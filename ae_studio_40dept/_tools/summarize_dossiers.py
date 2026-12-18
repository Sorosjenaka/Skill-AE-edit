import json, sys, pathlib

root = pathlib.Path(r"c:\Users\Refalia\Downloads\Video Motion\ae_studio_40dept")
tracker = json.loads((root / "_40_folder_mastery_tracker.json").read_text(encoding="utf-8"))
targets = set(sys.argv[1:])

for folder in tracker["folders"]:
    if targets and folder["id"] not in targets and folder["division"].upper() not in targets:
        continue
    if folder.get("existing_from_10dept"):
        continue
    dept_dir = root / folder["folder"]
    pngs = sorted([p.name for p in (dept_dir / "references").glob("*.png")]) if (dept_dir / "references").exists() else []
    print(f"================ {folder['folder']} (Div {folder['division']}) | PNGs={len(pngs)} ================")
    for v in folder["videos"]:
        vid = v["video_id"]
        dp = root / "_training_dossiers" / f"{vid}.json"
        if not dp.exists():
            print(f"  [PENDING] {vid} ({v['channel']})")
            continue
        d = json.loads(dp.read_text(encoding="utf-8"))
        fx = ", ".join(f"{x['term']}({x['count']})" for x in d.get("effects_detected", [])[:15])
        chs = ", ".join(f"{c['t']}s:{c['title']}" for c in d.get("chapters", [])[:8])
        print(f"  [{d['channel']}] {vid} | {d['title']} ({d['duration_sec']}s) | refs={d.get('reference_frames', [])}")
        if fx:
            print(f"    FX: {fx}")
        if chs:
            print(f"    CH: {chs}")
        for seg in d.get("key_transcript_segments", [])[:5]:
            print(f"    @{seg['t']}s: {seg['text'][:165]}")
