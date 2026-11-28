"""Controlled acquisition of the DataCo Smart Supply Chain dataset (CC BY 4.0)."""
from __future__ import annotations

import hashlib
import os
import tempfile
from pathlib import Path
import requests

DATASET_URL = (
    "https://data.mendeley.com/public-files/datasets/8gx2fvg2k6/files/"
    "72784be5-36d3-44fe-b75d-0edbf1999f65/file_downloaded"
)
RAW_DIR = Path(__file__).resolve().parents[1] / "data" / "raw"
TARGET_CSV = RAW_DIR / "DataCoSupplyChainDataset.csv"


def download_dataco(force: bool = False) -> Path:
    RAW_DIR.mkdir(parents=True, exist_ok=True)
    if TARGET_CSV.exists() and not force and TARGET_CSV.stat().st_size > 10_000_000:
        print(f"Using cached raw dataset: {TARGET_CSV} ({TARGET_CSV.stat().st_size:,} bytes)")
        return TARGET_CSV

    print(f"Downloading DataCo dataset (CC BY 4.0) from {DATASET_URL} ...")
    with requests.get(DATASET_URL, stream=True, timeout=60) as resp:
        resp.raise_for_status()
        sha = hashlib.sha256()
        fd, tmp_name = tempfile.mkstemp(dir=RAW_DIR, prefix="dataco_", suffix=".tmp")
        tmp_path = Path(tmp_name)
        try:
            with os.fdopen(fd, "wb") as f:
                for chunk in resp.iter_content(chunk_size=1024 * 256):
                    if chunk:
                        f.write(chunk)
                        sha.update(chunk)
            tmp_path.replace(TARGET_CSV)
        except Exception:
            tmp_path.unlink(missing_ok=True)
            raise

    print(f"Saved {TARGET_CSV} ({TARGET_CSV.stat().st_size:,} bytes, sha256={sha.hexdigest()[:16]}...)")
    return TARGET_CSV


if __name__ == "__main__":
    download_dataco()
