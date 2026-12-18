#!/usr/bin/env python3
"""Quick 4-Pillar Addictive Storytelling audit helper for MASTER_SCRIPT.md files.

Checks presence of key structural markers from:
- Pillar 1: Story Ladder (Misdirection, Stakes, Arcs/Loops)
- Pillar 2: Attention Trap (Deadline, Big Question, Head Fake, Re-Hook)
- Pillar 3: Retention by Action (continuous [ACT:...] / physical action tags)
- Pillar 4: Illusion of Novelty (Contrast, Urgency, Bullseye Proof)
"""

import re
import sys
from pathlib import Path


CHECKS = [
    ("Pillar 1 — Misdirection / Twist", r"(misdirection|twist|head fake|balik|ternyata|tapi)"),
    ("Pillar 2 — Stakes & Deadline", r"(deadline|jam\s*12|menit|hari|detik|hilang|rugi|disita|denda|bangkrut|dipecat|bayar)"),
    ("Pillar 3 — Retention by Action ([ACT] / physical motion)", r"(\[ACT:|tuang|potong|hitung|gali|ketuk|putar|buka|geser|stempel|tumpuk|pegang)"),
    ("Pillar 4 — Contrast & Bullseye Proof", r"(struk|bukti|layar|meteran|grafik|saldo|lapisan|nota|tagihan|vs|padahal)"),
    ("Frame-0 / Thumbnail Spec", r"(frame[- ]?0|thumbnail|close[- ]?up|ekspresi)"),
    ("Money Line / Share Trigger", r"(money line|whatsapp|share|kutip|kirim ke)"),
]


def audit_script(path: Path) -> int:
    text = path.read_text(encoding="utf-8", errors="replace")
    lower = text.lower()
    passed = 0
    print(f"=== 4-Pillar Audit: {path.name} ===")
    for label, pattern in CHECKS:
        hits = re.findall(pattern, lower)
        ok = len(hits) > 0
        if ok:
            passed += 1
        status = "PASS" if ok else "MISS"
        print(f"  [{status}] {label} (matches={len(hits)})")
    score = round((passed / len(CHECKS)) * 100)
    print(f"Total structural coverage: {passed}/{len(CHECKS)} ({score}%)")
    return 0 if passed >= 5 else 1


if __name__ == "__main__":
    if len(sys.argv) < 2:
        print("Usage: python audit_4pillar_script.py <path/to/MASTER_SCRIPT.md>")
        sys.exit(2)
    sys.exit(audit_script(Path(sys.argv[1])))
