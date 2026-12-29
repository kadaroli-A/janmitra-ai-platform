"""Generate optional offline Tamil voices for JanMitra. Model is not shipped.
Requires Piper >=1.5 and ffmpeg. Download official model and config separately.
No user text or personal information is sent to any service.
"""
import argparse, hashlib, json, re, subprocess, tempfile, wave
from pathlib import Path
from collections import defaultdict
MODEL_SHA="1a2c7e0e2aa79dc5992dd4c09a49e780d6604faa71b9e2219d0ea863c760f523"
CONFIG_SHA="f6eea46edf7d9b055b4630baa0f6b1ad86c09d858a981815780c61f906404846"
def sha(path):
 return hashlib.sha256(path.read_bytes()).hexdigest()
def prompts(root):
 s=(root/"frontend/tamil-prompts.js").read_text()
 # Parse the existing JS object, which is JSON-compatible.
 m=re.search(r"Object\.freeze\((\{.*\})\);",s,re.S)
 d=json.loads(m.group(1)); byfile=defaultdict(list)
 for text,url in d.items():byfile[Path(url.split("?")[0]).name].append(text)
 # Shared aliases represent the same question; retain the longer, more explicit text.
 return {name:max(texts,key=len) for name,texts in byfile.items()}
def main():
 p=argparse.ArgumentParser();p.add_argument("--root",type=Path,required=True);p.add_argument("--model",type=Path,required=True);p.add_argument("--config",type=Path,required=True)
 p.add_argument("--variants",choices=("a","b","both"),default="both");p.add_argument("--dry-run",action="store_true");a=p.parse_args()
 rows=prompts(a.root)
 if a.dry_run: print(json.dumps(rows,ensure_ascii=False,indent=2));return
 if sha(a.model)!=MODEL_SHA or sha(a.config)!=CONFIG_SHA:raise ValueError("Pinned model/config digest mismatch")
 from piper import PiperVoice,SynthesisConfig
 v=PiperVoice.load(a.model,config_path=a.config)
 variants={"a":1,"b":2}
 for label,speaker in variants.items():
  if a.variants not in ("both",label):continue
  out=a.root/"frontend/assets/audio"/("ta-"+label);out.mkdir(parents=True,exist_ok=True)
  for name,text in rows.items():
   with tempfile.TemporaryDirectory() as tmp:
    wav=Path(tmp)/"voice.wav"
    with wave.open(str(wav),"wb") as f:v.synthesize_wav(text,f,syn_config=SynthesisConfig(speaker_id=speaker,length_scale=1.05,sentence_silence=.15))
    subprocess.run(["ffmpeg","-nostdin","-v","error","-y","-i",str(wav),"-af","volume=-1.5dB","-codec:a","libmp3lame","-b:a","32k",str(out/name)],check=True)
  print(label,len(rows))
if __name__=="__main__":main()
