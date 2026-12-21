"""Check skill metadata, SDK mirrors and the generated catalog. Requires PyYAML."""
import argparse
import io
import re
import zipfile
from pathlib import Path

import yaml

ROOT = Path(__file__).resolve().parents[1]
SKILLS = ROOT / "skills"
SDK = ROOT / "ae_studio_40dept"
GROUPS = {
    "Cerita dan tempo": "01 38 39 41 73 79",
    "Audio dan dialog": "09 29 32 33 64 69",
    "Kamera dan gerak": "02 10 11 12 13 14 34 55 56 61 62",
    "Tipografi dan logo": "03 15 16 17 18 19 20 21 40 43 44 45 46 82 83 84",
    "UI, data dan format": "04 06 22 24 30 31 35 70",
    "Komposit, ilustrasi dan VFX": "05 07 23 25 26 27 28 36 37 42 47 57 58 59 60 71 72 74 75 76 78 80 81",
    "SDK, aset, warna dan pengiriman": "00 08 48 49 50 51 52 53 54 63 65 66 67 68 77",
}


def sync(path, data, write):
    if path.is_file():
        current = path.read_bytes()
        if path.suffix != ".zip":
            current = current.replace(b"\r\n", b"\n")
            data = data.replace(b"\r\n", b"\n")
        if current == data:
            return
    if not write:
        raise SystemExit(f"Out of sync: {path.relative_to(ROOT)}")
    path.parent.mkdir(parents=True, exist_ok=True)
    path.write_bytes(data)


def entry(folder):
    return f"- [{folder.name}](../skills/{folder.name}/SKILL.md)"


def portable(folder, write):
    bundle = io.BytesIO()
    files = [folder / "SKILL.md", folder / "agents/openai.yaml"]
    refs = sorted((folder / "references").glob("*.md"))
    with zipfile.ZipFile(bundle, "w") as archive:
        for file in files + refs:
            info = zipfile.ZipInfo(file.relative_to(SKILLS).as_posix())
            info.create_system = 3
            archive.writestr(info, file.read_text(encoding="utf-8").encode())
    sync(ROOT / "downloads/human-video-edit.zip", bundle.getvalue(), write)
    text = files[0].read_text(encoding="utf-8").split("---", 2)[2].strip()
    text = re.sub(r"\[([^\]]+)\]\(references/[^)]+\)", r"\1 di bawah", text)
    for ref in refs:
        text += "\n\n" + ref.read_text(encoding="utf-8").strip()
    sync(ROOT / "downloads/human-video-edit.md", (text + "\n").encode(), write)


def main(write):
    modules, extra = {}, []
    for skill in sorted(SKILLS.glob("*/SKILL.md")):
        folder = skill.parent
        parts = skill.read_text(encoding="utf-8-sig").split("---", 2)
        if len(parts) != 3 or parts[0].strip():
            raise SystemExit(f"Invalid frontmatter: {skill}")
        meta = yaml.safe_load(parts[1])
        if meta.get("name") != folder.name or not str(meta.get("description") or "").strip():
            raise SystemExit(f"Invalid name or description: {skill}")
        if re.match(r"^\d\d-", folder.name):
            key = folder.name[:2]
            if key in modules:
                raise SystemExit(f"Duplicate module {key}")
            modules[key] = folder
        elif folder.name != "human-video-edit":
            extra.append(folder)
    numbers = " ".join(GROUPS.values()).split()
    if sorted(numbers) != sorted(modules) or sorted(numbers) != [f"{n:02}" for n in range(85)]:
        raise SystemExit("Each department 00-84 must occur exactly once")
    for key, folder in modules.items():
        if 40 <= int(key) <= 79:
            continue
        for src in folder.rglob("*"):
            if src.is_file() and src.suffix.lower() in {".jsx", ".jsxinc", ".py", ".json", ".md"}:
                sync(SDK / src.relative_to(SKILLS), src.read_bytes(), write)
    main_skill = SKILLS / "human-video-edit"
    if not (main_skill / "SKILL.md").is_file():
        raise SystemExit("Missing human-video-edit")
    portable(main_skill, write)
    lines = ["# Katalog AE Studio", "", entry(main_skill), "",
             "Mulai dari tugas. Nomor 00–39 dan 80–84 memiliki SDK. Nomor 40–79 berupa panduan.",
             "Gunakan 30 fps untuk master dan hasil akhir. Pertahankan durasi ketika mengadaptasi contoh lama."]
    for title, ids in GROUPS.items():
        lines.extend(["", "## " + title, ""])
        lines.extend(entry(modules[i]) for i in ids.split())
    lines.extend(["", f"## Pustaka tambahan · {len(extra)} skill", "",
                  "Cari nama gaya atau alat dengan Ctrl+F. Sebagian adalah arsip proyek atau alat di luar AE.",
                  "Buka hanya yang relevan. Jangan jalankan skrip lama sebelum memeriksa lokasi file dan format.", ""])
    lines.extend(entry(folder) for folder in extra)
    sync(ROOT / "docs/catalog.md", ("\n".join(lines) + "\n").encode(), write)
    print(f"Editor + {len(modules)} modules + {len(extra)} extras. SDK text mirrors and catalog OK.")


if __name__ == "__main__":
    parser = argparse.ArgumentParser()
    parser.add_argument("--write", action="store_true", help="Refresh catalog and SDK text mirrors from skills/")
    main(parser.parse_args().write)
