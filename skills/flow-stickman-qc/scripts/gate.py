"""Local Flow handoff: cache visual reviews and publish the matching 2K asset once."""
import argparse
import hashlib
import io
import json
import os
from pathlib import Path
import re
import sqlite3
import sys
import tempfile
import uuid

from PIL import Image, ImageOps

SIZES = {'16:9': (2752, 1536), '9:16': (1536, 2752)}
EXT = {'PNG': '.png', 'JPEG': '.jpg', 'WEBP': '.webp'}
CHECKS = ('style', 'anatomy', 'layout', 'brief')
MAX_ATTEMPTS = 3  # first render plus two repairs, per shot
MAX_BYTES = 64 * 1024 * 1024
RUBRIC = 'flow-stickman-1'


def require(ok, message):
    if not ok:
        raise ValueError(message)


def text(obj, key, limit=1000):
    v = obj.get(key)
    require(isinstance(v, str) and 0 < len(v.strip()) <= limit, f'invalid {key}')
    return v.strip()


def packed(obj):
    return json.dumps(obj, ensure_ascii=False, sort_keys=True, separators=(',', ':'))


def digest(data):
    return hashlib.sha256(data).hexdigest()


def read_bytes(path):
    with path.open('rb') as f:
        require(0 < os.fstat(f.fileno()).st_size <= MAX_BYTES, 'empty or oversized image')
        data = f.read(MAX_BYTES + 1)
        require(len(data) <= MAX_BYTES, 'oversized image')
        return data


def file_path(root, value):
    require(isinstance(value, str) and value.strip(), 'missing local image path')
    p = Path(value)
    p = (p if p.is_absolute() else root / p).resolve(strict=True)
    require(p.is_file(), 'expected an image file')
    return p


def inspect_image(data):
    with Image.open(io.BytesIO(data)) as src:
        fmt = src.format
        require(fmt in EXT and src.width * src.height <= 32_000_000, 'unsupported image')
        require(getattr(src, 'n_frames', 1) == 1, 'expected one still frame')
        src.load()  # also catches partial downloads
        im = ImageOps.exif_transpose(src)
        stamp = im.convert('RGB').resize((32, 32), Image.Resampling.LANCZOS).tobytes()
        return im.size, EXT[fmt], stamp


def same_frame(a, b):
    # Guard against a wrong download. This is not an anatomy detector.
    diffs = [abs(x-y) for x, y in zip(a, b)]
    tiles = [sum(diffs[(y*32+x)*3+k] for y in range(ty, ty+4)
                 for x in range(tx, tx+4) for k in range(3))/48
             for ty in range(0,32,4) for tx in range(0,32,4)]
    return sum(diffs)/len(diffs) <= 8 and max(tiles) <= 30


def connect(root):
    store = root / '.flow-qc'
    store.mkdir(exist_ok=True)
    db = sqlite3.connect(store/'ledger.sqlite3', timeout=15)
    db.row_factory = sqlite3.Row
    db.execute('''CREATE TABLE IF NOT EXISTS cards (
        seq INTEGER PRIMARY KEY, shot TEXT NOT NULL, asset TEXT UNIQUE NOT NULL,
        ticket TEXT UNIQUE NOT NULL, spec TEXT NOT NULL, job TEXT NOT NULL,
        stamp BLOB NOT NULL, state TEXT NOT NULL, report TEXT, dest TEXT, final_sha TEXT)''')
    db.execute('CREATE INDEX IF NOT EXISTS by_shot ON cards(shot,seq)')
    return db


def latest(db, shot):
    return db.execute('SELECT * FROM cards WHERE shot=? ORDER BY seq DESC LIMIT 1', (shot,)).fetchone()


def summary(row):
    out = {k: row[k] for k in ('shot','asset','ticket','state')}
    if row['report'] and row['state'] in ('RETRY','HOLD','HOLD_LIMIT'):
        out['review'] = json.loads(row['report'])
    if row['dest']:
        out['file' if row['state']=='PUBLISHED' else 'previous_file'] = row['dest']
    return out


def prepare(db, root, x):
    shot = text(x, 'shot', 65).upper()
    require(re.fullmatch(r'[A-Z0-9][A-Z0-9_-]{0,63}', shot) and
            not re.fullmatch(r'CON|PRN|AUX|NUL|COM[1-9]|LPT[1-9]', shot), 'invalid shot ID')
    asset, brief = text(x, 'asset', 200), text(x, 'brief', 6000)
    ratio, folder = x.get('ratio','16:9'), x.get('folder','shots')
    require(ratio in SIZES and folder in ('shots','thumbs'), 'invalid ratio/folder')
    paths, hashes, size, stamp = {}, {}, None, None
    for key in ('image','reference','detail'):
        if key != 'image' and not x.get(key):
            continue
        p = file_path(root, x.get(key))
        data = read_bytes(p)
        dimensions, _, sample = inspect_image(data)
        hashes[key] = digest(data)
        paths[key] = str(p)
        if key == 'image':
            size, stamp = dimensions, sample
    w,h = size
    W,H = SIZES[ratio]
    require(max(w,h) >= 640 and abs((w/h)/(W/H)-1) <= .04,
            'open the full card and capture only the complete artwork, at least 640px on the long edge')
    spec = digest(packed([RUBRIC,shot,asset,brief,ratio,folder,hashes]).encode())
    old = db.execute('SELECT * FROM cards WHERE asset=?',(asset,)).fetchone()
    top = latest(db,shot)
    if old:
        require(old['shot'] == shot, 'card/version already bound to another shot')
        require(top['ticket'] == old['ticket'], 'old card superseded by a newer attempt')
        if old['spec'] == spec and not (x.get('recheck') is True and old['state'] in ('HOLD','PASS_PREVIEW','PUBLISHED')):
            out = summary(old)
            if old['state'] == 'READY':
                # Allow the same immutable pixels to be referenced at a new local path.
                job = json.loads(old['job']); job.update(paths)
                db.execute('UPDATE cards SET job=? WHERE seq=?',(packed(job),old['seq']))
                out['job'] = job
            return out
        require(x.get('recheck') is True and old['state'] in ('HOLD','PASS_PREVIEW','PUBLISHED','READY'),
                'changed evidence: recheck the same confirmed card explicitly; use a new asset ID for a regenerated card')
    elif top:
        require(top['state'] == 'RETRY', f"latest shot state is {top['state']}; no new generation due")
        require(db.execute('SELECT count(*) FROM cards WHERE shot=?',(shot,)).fetchone()[0] < MAX_ATTEMPTS,
                'regeneration budget exhausted')
    ticket = uuid.uuid4().hex
    job = dict(shot=shot, asset=asset, ticket=ticket, brief=brief, ratio=ratio, folder=folder,
               hashes=hashes, **paths)
    if old:
        db.execute("UPDATE cards SET ticket=?,spec=?,job=?,stamp=?,state='READY',report=NULL WHERE seq=?",
                   (ticket,spec,packed(job),stamp,old['seq']))
    else:
        db.execute("INSERT INTO cards(shot,asset,ticket,spec,job,stamp,state) VALUES(?,?,?,?,?,?,'READY')",
                   (shot,asset,ticket,spec,packed(job),stamp))
    return dict(shot=shot,asset=asset,ticket=ticket,state='READY',job=job)


def current(db, x):
    ticket, asset = text(x,'ticket',64), text(x,'asset',200)
    row = db.execute('SELECT * FROM cards WHERE ticket=? AND asset=?',(ticket,asset)).fetchone()
    require(row, 'unknown or superseded review ticket/card')
    require(latest(db,row['shot'])['ticket'] == ticket, 'a newer card superseded this review')
    return row


def record(db, root, x):
    row = current(db,x)
    if row['state'] != 'READY':
        return summary(row)  # idempotent delivery; never turn an old reject into a pass
    report = x.get('review')
    # Missing evidence, malformed model output, inaccessible images or stale pixels fail closed.
    try:
        require(isinstance(report,dict) and report.get('seen') is True,
                str(report.get('reason','pixels not verified'))[:300] if isinstance(report,dict) else 'missing review')
        job = json.loads(row['job'])
        for key, fingerprint in job['hashes'].items():
            require(digest(read_bytes(Path(job[key]))) == fingerprint, f'{key} changed since dispatch')
        grades = []
        for key in CHECKS:
            check = report.get(key)
            require(isinstance(check,dict), f'missing {key} check')
            evidence = text(check,'evidence',800)
            require(len(evidence) >= 8 and check.get('grade') in ('ok','defect','unclear'), f'incomplete {key} evidence')
            grades.append(check['grade'])
        if 'defect' in grades:
            text(report, 'repair', 1200)
            n = db.execute('SELECT count(*) FROM cards WHERE shot=?',(row['shot'],)).fetchone()[0]
            state = 'RETRY' if n < MAX_ATTEMPTS else 'HOLD_LIMIT'
        else:
            state = 'HOLD' if 'unclear' in grades else 'PASS_PREVIEW'
    except (ValueError,OSError) as e:
        state, report = 'HOLD', {'reason':str(e)[:320]}
    db.execute('UPDATE cards SET state=?,report=? WHERE ticket=?',(state,packed(report),row['ticket']))
    return summary(current(db,x))


def install_once(path,data):
    fd, name = tempfile.mkstemp(prefix='.flow-publish-',suffix='.tmp',dir=path.parent)
    try:
        with os.fdopen(fd,'wb') as f:
            f.write(data)
        if os.name == 'nt':
            os.rename(name,path)  # Windows refuses to replace an existing destination
        else:
            os.link(name,path)  # atomic no-clobber on POSIX
    finally:
        Path(name).unlink(missing_ok=True)


def publish(db, root, x):
    row = current(db,x)
    require(row['state'] in ('PASS_PREVIEW','PUBLISHED'), 'visual review has not passed')
    job = json.loads(row['job'])
    data = read_bytes(file_path(root,x.get('file')))
    size, ext, stamp = inspect_image(data)
    require(size == SIZES[job['ratio']], f"expected Flow 2K {SIZES[job['ratio']]}; got {size}")
    require(same_frame(row['stamp'],stamp),'download differs from reviewed frame; verify card ID or visually recheck full 2K')
    sha = digest(data)
    if row['state'] == 'PUBLISHED':
        require(sha == row['final_sha'] == digest(read_bytes(Path(row['dest']))),'published file or source has changed')
        return summary(row)
    require(not db.execute('SELECT 1 FROM cards WHERE final_sha=? AND shot!=?',(sha,row['shot'])).fetchone(),
            'identical final file already published for a different shot')
    folder = root/job['folder']; folder.mkdir(exist_ok=True)
    require(folder.resolve().parent == root,'output folder redirects outside episode')
    dest = folder/(row['shot']+ext)
    existing = [p for p in folder.glob(row['shot']+'.*') if p.suffix.lower() in ('.jpeg','.jpg','.png','.webp')]
    if existing:
        require(len(existing)==1 and existing[0].resolve().parent == folder and
                digest(read_bytes(existing[0])) == sha, 'existing shot differs; keep reviewed download in staging for versioned replacement')
        dest = existing[0]
    else:
        install_once(dest,data)
    db.execute("UPDATE cards SET state='PUBLISHED',dest=?,final_sha=? WHERE ticket=?",(str(dest),sha,row['ticket']))
    return summary(current(db,x))


def index_manifest(root, manifest):
    path=file_path(root,manifest)
    data=json.loads(path.read_text(encoding='utf-8-sig'))
    require(isinstance(data,dict) and isinstance(data.get('shots'),list),'expected episode manifest with shots[]')
    index={}
    for shot in data['shots']:
        require(isinstance(shot,dict),'invalid manifest shot')
        key=text(shot,'id',65).upper()
        require(key not in index,f'duplicate manifest ID: {key}')
        index[key]=shot
    return index,path.parent


def run(action, root, items, manifest=None):
    root = Path(root).resolve(strict=True)
    require(root.is_dir(),'episode root does not exist')
    require(isinstance(items,list) and len(items)<=128,'input must be a JSON array of at most 128 items')
    shots,base=index_manifest(root,manifest) if action=='prepare' and manifest else (None,None)
    db = connect(root)
    try:
        if action == 'status':
            return [summary(r) for r in db.execute('SELECT * FROM cards ORDER BY seq')]
        result, jobs, dispatched = [], [], set()
        for x in items:
            try:
                require(isinstance(x,dict),'item must be an object')
                if shots is not None:
                    key=text(x,'shot',65).upper()
                    require(key in shots,f'{key} is not in manifest')
                    entry=shots[key]; x=dict(x)
                    x.setdefault('brief',entry.get('flow_2k_prompt'))
                    slots=entry.get('ref_slots') or {}
                    anchor=slots.get('slot1_style_anchor') if isinstance(slots,dict) else None
                    if isinstance(anchor,str) and anchor.strip().lower() not in ('','none'):
                        x.setdefault('reference',str(base/anchor))
                with db:
                    db.execute('BEGIN IMMEDIATE')
                    out = {'prepare':prepare,'record':record,'publish':publish}[action](db,root,x)
                job = out.pop('job',None)
                if job and job['ticket'] not in dispatched:
                    jobs.append(job); dispatched.add(job['ticket'])
            except (TypeError,ValueError,OSError,sqlite3.Error,Image.DecompressionBombError) as e:
                out = {'shot':x.get('shot') if isinstance(x,dict) else None,
                       'asset':x.get('asset') if isinstance(x,dict) else None,'state':'BLOCKED','reason':str(e)[:400]}
            result.append(out)
        return {'status':result, **({'jobs':jobs} if action=='prepare' else {})}
    finally:
        db.close()


if __name__ == '__main__':
    p = argparse.ArgumentParser(description=__doc__)
    p.add_argument('action',choices=['prepare','record','publish','status'])
    p.add_argument('--root',required=True,help='existing episode/staging directory')
    p.add_argument('--manifest',help='optional prompts_ep*.json for prepare; fetch brief/anchor by shot ID')
    p.add_argument('--input',default='-',help='JSON array file, or stdin (default)')
    ns = p.parse_args()
    try:
        raw = [] if ns.action=='status' else json.loads((sys.stdin.buffer.read() if ns.input=='-' else Path(ns.input).read_bytes()).decode('utf-8-sig'))
        print(json.dumps(run(ns.action,ns.root,raw,ns.manifest),ensure_ascii=True))
    except (ValueError,OSError,sqlite3.Error) as err:
        sys.exit(str(err))
