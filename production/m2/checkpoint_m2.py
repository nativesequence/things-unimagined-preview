"""Update cross-agent continuity ledger and SHA-256 manifest for M2 master revisions."""
from __future__ import annotations

import argparse
import hashlib
import json
from pathlib import Path
import subprocess

ROOT = Path(__file__).resolve().parents[2]


def update_sha256() -> Path:
    assets = sorted(
        p
        for base in ["references", "assets/mote"]
        for p in (ROOT / base).rglob("*")
        if p.is_file() and not p.name.endswith(".blend1")
    )
    out = ROOT / "production" / "assets.sha256"
    lines = [f"{hashlib.sha256(p.read_bytes()).hexdigest()}  {p.relative_to(ROOT)}\n" for p in assets]
    out.write_text("".join(lines))
    return out


if __name__ == "__main__":
    p = update_sha256()
    print(f"Updated {p.relative_to(ROOT)} ({len(p.read_text().splitlines())} entries)")
