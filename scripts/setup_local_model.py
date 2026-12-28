"""Download the pinned, official Qwen model for the optional offline demo."""
import argparse
import hashlib
from pathlib import Path
import urllib.request

MODEL = "Qwen3-1.7B-Q8_0.gguf"
REVISION = "90862c4b9d2787eaed51d12237eafdfe7c5f6077"
SHA256 = "061b54daade076b5d3362dac252678d17da8c68f07560be70818cace6590cb1a"
SIZE = 1834426016
URL = f"https://huggingface.co/Qwen/Qwen3-1.7B-GGUF/resolve/{REVISION}/{MODEL}?download=true"


def verify(path):
    if not path.is_file() or path.stat().st_size != SIZE:
        return False
    with path.open("rb") as source:
        return hashlib.file_digest(source, "sha256").hexdigest() == SHA256


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--download", action="store_true", help="Download about 1.8 GB from the official Qwen model repository.")
    parser.add_argument("--directory", type=Path, default=Path.home() / ".janmitra-models", help="Model folder outside the repository.")
    args = parser.parse_args()
    dest = args.directory.expanduser() / MODEL
    if verify(dest):
        print("Verified model:", dest)
        return 0
    if not args.download:
        print("Model missing or invalid. Run again with --download to download the pinned 1.8 GB artifact.")
        return 1
    args.directory.mkdir(parents=True, exist_ok=True)
    temporary = dest.with_suffix(".partial")
    try:
        with urllib.request.urlopen(URL, timeout=60) as response, temporary.open("wb") as output:
            remaining = SIZE
            while remaining:
                chunk = response.read(min(1024*1024, remaining))
                if not chunk:
                    raise OSError("Incomplete model download")
                output.write(chunk)
                remaining -= len(chunk)
            if response.read(1):
                raise OSError("Unexpected model size")
        if not verify(temporary):
            raise OSError("Model SHA-256 mismatch")
        temporary.replace(dest)
        print("Verified model:", dest)
    except Exception as exc:
        print("Model download not completed:", type(exc).__name__)
        return 1
    finally:
        temporary.unlink(missing_ok=True)
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
