"""Install the checksum-pinned official llama.cpp CPU runtime for Windows."""
import hashlib
from pathlib import Path
import shutil
import sys
import urllib.request
import zipfile

sys.path.insert(0, str(Path(__file__).resolve().parents[1]))
from backend.windows_local_runtime import RUNTIME_RELEASE, RUNTIME_ARCHIVE, RUNTIME_SHA256, runtime_root

def main():
    if sys.platform != "win32":
        print("This portable runtime is for Windows x64 only.")
        return 1
    root = runtime_root()
    root.parent.mkdir(parents=True, exist_ok=True)
    archive = root.parent / RUNTIME_ARCHIVE
    valid = False
    if archive.is_file():
        with archive.open("rb") as source:
            valid = hashlib.file_digest(source, "sha256").hexdigest() == RUNTIME_SHA256
    if not valid:
        url = f"https://github.com/ggml-org/llama.cpp/releases/download/{RUNTIME_RELEASE}/{RUNTIME_ARCHIVE}"
        partial = archive.with_suffix(".partial")
        try:
            with urllib.request.urlopen(url, timeout=60) as response, partial.open("wb") as dest:
                shutil.copyfileobj(response, dest)
            with partial.open("rb") as f:
                if hashlib.file_digest(f,"sha256").hexdigest() != RUNTIME_SHA256:
                    raise OSError("CPU runtime checksum mismatch")
            partial.replace(archive)
        finally:
            partial.unlink(missing_ok=True)
    with zipfile.ZipFile(archive) as z:
        # The official archive is checksum-pinned. Reject any unsafe member path.
        for member in z.infolist():
            if not (root / member.filename).resolve().is_relative_to(root.resolve()):
                raise OSError("Unexpected archive member")
        z.extractall(root)
    if not (root/"llama-server.exe").is_file():
        raise OSError("CPU runtime executable missing")
    print("Verified official Windows CPU runtime:", RUNTIME_RELEASE)
    return 0

if __name__ == "__main__":
    raise SystemExit(main())
