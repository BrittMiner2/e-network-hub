#!/usr/bin/env python3
"""Stage hero WebP swap candidates (Lane 4k, Jan 1 2027).

Offline and explicit: re-encodes the two bundled hero JPEGs to WebP
q80 under assets/staged/ and writes assets/staged/manifest.json with
sizes, dimensions and SHA-256 for both sides. It never edits app code
and never swaps the bundled art; the swap stays gated on an on-device
visual check (expo.webp.enabled=true already ships in
android/gradle.properties, so no config change rides with the swap).
Requires Pillow with WebP support. Run: python3 scripts/stage-hero-webp.py
"""
import hashlib
import io
import json
import math
import os

from PIL import Image

ROOT = os.path.join(os.path.dirname(__file__), "..")
QUALITY = 80
HEROES = ["hero-network", "hero-eschool"]


def sha256(data: bytes) -> str:
    return hashlib.sha256(data).hexdigest()


def psnr_db(a: Image.Image, b: Image.Image) -> float:
    """Peak signal-to-noise of candidate b against source a, dB."""
    pa, pb = a.tobytes(), b.convert(a.mode).tobytes()
    mse = sum((x - y) ** 2 for x, y in zip(pa, pb)) / len(pa)
    return round(10 * math.log10(255 * 255 / mse), 2) if mse else 99.0


def main() -> None:
    staged_dir = os.path.join(ROOT, "assets", "staged")
    os.makedirs(staged_dir, exist_ok=True)
    entries = []
    for name in HEROES:
        src_path = os.path.join(ROOT, "assets", f"{name}.jpg")
        with open(src_path, "rb") as fh:
            src_bytes = fh.read()
        src = Image.open(io.BytesIO(src_bytes))
        src.load()
        buf = io.BytesIO()
        src.save(buf, "WEBP", quality=QUALITY, method=6)
        cand_bytes = buf.getvalue()
        cand = Image.open(io.BytesIO(cand_bytes))
        cand.load()
        assert cand.format == "WEBP" and cand.size == src.size, (name, cand.format, cand.size)
        out_path = os.path.join(staged_dir, f"{name}.webp")
        with open(out_path, "wb") as fh:
            fh.write(cand_bytes)
        entries.append({
            "name": name,
            "source": f"assets/{name}.jpg",
            "sourceBytes": len(src_bytes),
            "sourceSha256": sha256(src_bytes),
            "candidate": f"assets/staged/{name}.webp",
            "candidateBytes": len(cand_bytes),
            "candidateSha256": sha256(cand_bytes),
            "width": src.size[0],
            "height": src.size[1],
            "savedBytes": len(src_bytes) - len(cand_bytes),
            "psnrDbVsSource": psnr_db(src, cand),
        })
        print(f"{name}: {len(src_bytes)} -> {len(cand_bytes)} bytes "
              f"(saves {len(src_bytes) - len(cand_bytes)}), {src.size[0]}x{src.size[1]}, "
              f"PSNR {entries[-1]['psnrDbVsSource']} dB")
    manifest = {
        "status": "staged-not-swapped",
        "lane": "4k",
        "date": "2027-01-01",
        "encoder": f"Pillow WebP quality={QUALITY} method=6",
        "gate": "On-device visual check on Aerick moto g (hero at display size, "
                "scrim + type over art), then swap the two require() lines and "
                "delete the JPEGs in the same change; expo.webp.enabled=true "
                "already set, no config change needed.",
        "totalSourceBytes": sum(e["sourceBytes"] for e in entries),
        "totalCandidateBytes": sum(e["candidateBytes"] for e in entries),
        "totalSavedBytes": sum(e["savedBytes"] for e in entries),
        "heroes": entries,
    }
    with open(os.path.join(staged_dir, "manifest.json"), "w") as fh:
        json.dump(manifest, fh, indent=2)
        fh.write("\n")
    print(f"total: {manifest['totalSourceBytes']} -> {manifest['totalCandidateBytes']} "
          f"(saves {manifest['totalSavedBytes']} bytes); staged, NOT swapped")


if __name__ == "__main__":
    main()
