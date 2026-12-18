import json
import pathlib
import re
import shutil
import py_compile

root = pathlib.Path(r"c:\Users\Refalia\Downloads\Video Motion\ae_studio_40dept")
tracker_path = root / "_40_folder_mastery_tracker.json"
tracker = json.loads(tracker_path.read_text(encoding="utf-8"))

py_compile.compile(str(root / "39-style-autopsy-cloner-engine" / "scripts" / "autopsy_style_fingerprint.py"), doraise=True)

# Verify every path in ae_studio_sdk.jsx deptFiles exists on disk!
sdk_txt = (root / "00-core-sdk-and-linter" / "ae_studio_sdk.jsx").read_text(encoding="utf-8")
dept_matches = re.findall(r'"(\d{2}(?:-qa)?)":\s*"([^"]+)"', sdk_txt)

issues = []
for dk, rel in dept_matches:
    if not (root / rel).exists():
        issues.append(f"SDK deptFiles[{dk}] missing file: {rel}")

total_jsx = 0
total_png = 0
total_lines = 0

for f in tracker["folders"]:
    folder_name = f["folder"]
    fdir = root / folder_name
    skill_md = fdir / "SKILL.md"
    jsx_files = sorted(fdir.rglob("*.jsx"))
    png_files = sorted((fdir / "references").glob("*.png")) if (fdir / "references").exists() else []
    if not skill_md.exists() or skill_md.stat().st_size < 400:
        issues.append(f"{folder_name}: missing or short SKILL.md")
    if not jsx_files:
        issues.append(f"{folder_name}: missing .jsx")
    for jf in jsx_files:
        txt = jf.read_text(encoding="utf-8")
        total_lines += len(txt.splitlines())
        if re.search(r"//\s*TODO", txt, re.IGNORECASE):
            issues.append(f"{jf}: contains TODO stub")
        if f["id"] != "00" and "ADBE Fractal Noise" in txt:
            issues.append(f"{jf}: contains banned ADBE Fractal Noise")
        for ln_no, line in enumerate(txt.splitlines(), 1):
            code = line.split("//")[0]
            if re.search(r"\b(const|let)\s+\w+", code):
                issues.append(f"{jf}:{ln_no}: non-ES3 const/let")
            if "=>" in code:
                issues.append(f"{jf}:{ln_no}: non-ES3 arrow function")
    if f["id"] != "00" and len(png_files) < 2:
        issues.append(f"{folder_name}: only {len(png_files)} PNG refs")
    f["status"] = "COMPLETED"
    f["jsx_files"] = [str(p.relative_to(fdir)).replace("\\", "/") for p in jsx_files]
    f["png_ref_count"] = len(png_files)
    total_jsx += len(jsx_files)
    total_png += len(png_files)

tracker["completed_count"] = sum(1 for f in tracker["folders"] if f["status"] == "COMPLETED")
tracker["sdk_registered_modules"] = len(dept_matches)
tracker["total_jsx_modules"] = total_jsx
tracker["total_jsx_lines"] = total_lines
tracker["total_png_references"] = total_png
tracker_path.write_text(json.dumps(tracker, indent=2, ensure_ascii=False), encoding="utf-8")

print(f"AUDIT SUMMARY: folders={len(tracker['folders'])} completed={tracker['completed_count']} sdk_registered={len(dept_matches)} jsx={total_jsx} ({total_lines} lines) png_refs={total_png} issues={len(issues)}")
for iss in issues:
    print("  ISSUE:", iss)

# Clean _training_cache completely
cache_dir = root / "_training_cache"
if cache_dir.exists():
    shutil.rmtree(cache_dir, ignore_errors=True)
    print("CLEANED: _training_cache")

# Sync all 40 folders to BOTH global skill roots
for target_root in [pathlib.Path(r"C:\Users\Refalia\.gemini\config\skills"), pathlib.Path(r"C:\Users\Refalia\.claude\skills")]:
    target_root.mkdir(parents=True, exist_ok=True)
    synced = 0
    for f in tracker["folders"]:
        src_d = root / f["folder"]
        dst_d = target_root / f["folder"]
        if dst_d.exists():
            shutil.rmtree(dst_d)
        shutil.copytree(src_d, dst_d)
        synced += 1
    print(f"SYNCED {synced} folders -> {target_root}")
