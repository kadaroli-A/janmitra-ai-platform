"""Pinned local-only Windows llama.cpp runtime, with no external model calls."""
import atexit
import json
import os
from pathlib import Path
import secrets
import socket
import subprocess
import time
from urllib.request import Request, build_opener, ProxyHandler

RUNTIME_RELEASE = "b13815"
RUNTIME_ARCHIVE = f"llama-{RUNTIME_RELEASE}-bin-win-cpu-x64.zip"
RUNTIME_SHA256 = "2c92dcb51639d40a952dacadcb2b14f92a65e2521663626fe9dc83024a391f71"

def runtime_root():
    return Path.home() / ".janmitra-models" / f"llama-{RUNTIME_RELEASE}"

class WindowsLocalRuntime:
    def __init__(self, model_path):
        exe = runtime_root() / "llama-server.exe"
        if not exe.is_file():
            raise FileNotFoundError("Run the Windows local demo preparation first")
        # Use a temporary private loopback address, never a user-supplied host.
        with socket.socket() as sock:
            sock.setsockopt(socket.SOL_SOCKET, socket.SO_EXCLUSIVEADDRUSE, 1)
            sock.bind(("127.0.0.1", 0))
            port = sock.getsockname()[1]
        self.base = f"http://127.0.0.1:{port}"
        self.key = secrets.token_urlsafe(32)
        self.opener = build_opener(ProxyHandler({}))
        self.process = subprocess.Popen(
            [str(exe), "-m", str(Path(model_path).resolve()), "--host", "127.0.0.1",
             "--port", str(port), "--api-key", self.key, "--no-webui",
             "--reasoning", "off", "-ngl", "0", "-t", "2", "-c", "4096"],
            stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL,
            creationflags=subprocess.CREATE_NO_WINDOW,
        )
        atexit.register(self.close)
        try:
            for _ in range(120):
                if self.process.poll() is not None:
                    raise RuntimeError("Local Windows runtime exited during startup")
                try:
                    if self.request("/health", timeout=2).get("status") == "ok":
                        return
                except (OSError, ValueError):
                    pass
                time.sleep(1)
            raise TimeoutError("Local Windows model startup timed out")
        except BaseException:
            self.close()
            raise

    def request(self, path, body=None, timeout=180):
        data = None if body is None else json.dumps(body, ensure_ascii=False).encode("utf-8")
        request = Request(self.base+path, data=data, headers={
            "Authorization": "Bearer "+self.key, "Content-Type": "application/json"})
        with self.opener.open(request, timeout=timeout) as result:
            return json.load(result)

    def complete(self, messages, grammar, max_tokens):
        result = self.request("/v1/chat/completions", {
            "messages": messages, "grammar": grammar, "max_tokens": max_tokens,
            "temperature": 0, "stream": False,
        })
        return result["choices"][0]["message"]["content"]

    def close(self):
        if self.process.poll() is None:
            self.process.terminate()
            try:
                self.process.wait(timeout=10)
            except subprocess.TimeoutExpired:
                self.process.kill()
                self.process.wait(timeout=10)
