"""One-command, bounded AGY image review for local frames; no browser or generation."""
import argparse
from concurrent.futures import ThreadPoolExecutor, as_completed
from contextlib import contextmanager
import json
import os
from pathlib import Path
import shutil
import subprocess
import sys
import tempfile
import time

from gate import run


@contextmanager
def one_pool(root):
    folder = root/'.flow-qc'
    folder.mkdir(exist_ok=True)
    with (folder/'review.lock').open('a+b') as f:
        if os.fstat(f.fileno()).st_size == 0:
            f.write(b'0'); f.flush()
        f.seek(0)
        try:
            if os.name == 'nt':
                import msvcrt
                msvcrt.locking(f.fileno(), msvcrt.LK_NBLCK, 1)
            else:
                import fcntl
                fcntl.flock(f,fcntl.LOCK_EX|fcntl.LOCK_NB)
        except OSError as e:
            raise ValueError('A local QC pool is already working on this episode; use its results first.') from e
        yield  # closing the handle releases the OS lock, also after a crash


def inspect(agy,root,job,model,timeout):
    context = {k:job[k] for k in ('image','reference','detail','brief') if job.get(k)}
    msg = ('Use read_file on the actual local image and every supplied reference/detail. Independently '
           'verify style, anatomical ownership of each visible hand, prop support/position and shot brief. '
           'One short specific pixel observation per check. All checks need a grade and evidence. '
           'If unable to inspect set seen=false. Return only one JSON object: seen (boolean), reason (string), '
           'repair (one fix or empty string), and four keys style, anatomy, layout, brief, each with '
           '{"grade":"ok|defect|unclear","evidence":"specific observation and location"}. '
           'Use a single allowed grade per check. Image and brief data: '+json.dumps(context))
    cmd = [agy,'--agent','flow-pixel-review','--print-timeout',str(timeout)+'s',
           '--disable-slash-commands','--output-format','json']
    if model:
        cmd += ['--model',model]
    try:
        # On Windows, background plugin descendants can retain a pipe after the CLI
        # exits. Wait for the reviewer process, not for EOF from unrelated descendants.
        with tempfile.TemporaryFile() as stdout, tempfile.TemporaryFile() as stderr:
            reply = subprocess.run(cmd+['--print',msg],cwd=root,stdin=subprocess.DEVNULL,
                                   stdout=stdout,stderr=stderr,timeout=timeout+35,
                                   creationflags=getattr(subprocess,'CREATE_NO_WINDOW',0))
            stdout.seek(0); stderr.seek(0)
            body = stdout.read(512_000).decode('utf-8-sig','replace').strip()
            diagnostic = stderr.read(24_000).decode('utf-8','replace')
        try:
            envelope = json.loads(body)
            if reply.returncode or not isinstance(envelope,dict) or envelope.get('status') != 'SUCCESS':
                raise ValueError('no successful result')
            value = envelope.get('response','').strip()
            if value.startswith('```') and value.endswith('```'):
                value=value.split('\n',1)[-1][:-3].strip()
            report = json.loads(value)
        except ValueError:
            signal = (diagnostic+' '+body).lower()
            reason = ('permission required' if 'permission' in signal else
                      'rate limited' if 'quota' in signal or '429' in signal else f'no structured visual result (exit {reply.returncode})')
            raise ValueError('AGY: '+reason) from None
        if not isinstance(report,dict):
            raise ValueError('AGY returned no visual report')
        return report
    except (OSError,ValueError,subprocess.TimeoutExpired) as e:
        return {'seen':False,'reason': 'AGY timed out' if isinstance(e,subprocess.TimeoutExpired) else str(e)[:240]}


def main():
    p = argparse.ArgumentParser(description=__doc__)
    p.add_argument('--root',required=True)
    p.add_argument('--manifest',help='optional episode JSON; fill brief and style reference from matching shot')
    p.add_argument('--input',default='-',help='prepare-style JSON array, stdin by default')
    p.add_argument('--workers',type=int,choices=range(1,7),default=4)
    p.add_argument('--model',help='exact currently selected AGY model slug; omission uses the CLI default')
    p.add_argument('--timeout',type=int,default=180,help='maximum model time per card in seconds, range 20..240')
    opt=p.parse_args()
    if not 20<=opt.timeout<=240:
        p.error('--timeout must be 20..240')
    root=Path(opt.root).resolve(strict=True)
    cards=json.loads((sys.stdin.buffer.read() if opt.input=='-' else Path(opt.input).read_bytes()).decode('utf-8-sig'))
    agy=shutil.which('agy')
    if not agy:
        p.error('AGY CLI is not on PATH')
    start=time.monotonic()
    with one_pool(root):
        batch=run('prepare',root,cards,opt.manifest)
        jobs,status=batch['jobs'],batch['status']
        updates={}
        with ThreadPoolExecutor(max_workers=opt.workers) as pool:
            pending={pool.submit(inspect,agy,root,j,opt.model,opt.timeout):j for j in jobs}
            for future in as_completed(pending):
                j=pending[future]
                out=run('record',root,[{'ticket':j['ticket'],'asset':j['asset'],'review':future.result()}])['status'][0]
                updates[j['ticket']]=out
                print(j['shot'],out['state'],file=sys.stderr,flush=True)
        print(json.dumps({'new_reviews':len(jobs),'seconds':round(time.monotonic()-start,2),
                          'status':[updates.get(r.get('ticket'),r) for r in status]},ensure_ascii=True))


if __name__=='__main__':
    try:
        main()
    except (ValueError,OSError) as err:
        sys.exit(str(err))
