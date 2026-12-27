"""Render an original, silent illustrated motion layer for local scheme tutorials.
The localized verified application instructions are overlaid by the player,
so one reusable video avoids shipping hundreds of stale recordings.
"""
import math, subprocess, tempfile
from pathlib import Path
from PIL import Image, ImageDraw

ROOT = Path(__file__).resolve().parents[1]
OUT = ROOT / "frontend/assets/video/application-walkthrough.mp4"
W,H=480,270
FPS=8
with tempfile.TemporaryDirectory() as tmp:
    tmp=Path(tmp)
    proc=subprocess.Popen(["ffmpeg","-hide_banner","-loglevel","error","-y","-f","rawvideo","-pix_fmt","rgb24","-s",f"{W}x{H}","-r",str(FPS),"-i","-","-an","-c:v","libx264","-preset","veryfast","-crf","30","-pix_fmt","yuv420p","-g","32","-movflags","+faststart",str(tmp/"loop.mp4")],stdin=subprocess.PIPE)
    for i in range(FPS*12):
        t=i/FPS
        im=Image.new("RGB",(W,H),(12,48,43));d=ImageDraw.Draw(im)
        for x in range(W):
            blend=x/W
            d.line((x,0,x,H),fill=(int(12+12*blend),int(48+33*blend),int(43+19*blend)))
        # Nonliteral background illustration: animated checklist and civic help.
        for j in range(6):
            x=int(340+94*math.sin(t*.28+j*1.2));y=int(135+100*math.cos(t*.28+j*1.2))
            d.ellipse((x-10,y-10,x+10,y+10),fill=(38,95,75))
        yoff=int(3*math.sin(t*math.pi/3))
        d.rounded_rectangle((348,38+yoff,452,182+yoff),radius=10,fill=(25,95,76),outline=(84,157,118),width=2)
        d.rounded_rectangle((358,48+yoff,442,172+yoff),radius=6,fill=(232,246,231))
        d.rounded_rectangle((383,43+yoff,417,58+yoff),radius=5,fill=(233,185,78))
        for row in range(3):
            yy=78+row*30+yoff
            d.rounded_rectangle((368,yy,380,yy+12),radius=3,fill=(86,151,110))
            phase=(t+row*1.5)%6
            if phase>0.7:
                d.line((370,yy+6,374,yy+10,380,yy+1),fill=(255,255,255),width=2)
            d.rounded_rectangle((386,yy+2,430,yy+6),radius=2,fill=(114,155,132))
            d.rounded_rectangle((386,yy+9,416,yy+11),radius=1,fill=(169,194,172))
        d.rounded_rectangle((371,195,429,218),radius=11,fill=(244,202,103))
        d.line((391,205,397,210,409,200),fill=(20,75,52),width=3)
        proc.stdin.write(im.tobytes())
    proc.stdin.close()
    if proc.wait()!=0: raise SystemExit("ffmpeg render failed")
    subprocess.run(["ffmpeg","-hide_banner","-loglevel","error","-y","-stream_loop","9","-i",str(tmp/"loop.mp4"),"-c","copy","-movflags","+faststart",str(OUT)],check=True)
subprocess.run(["ffmpeg","-hide_banner","-loglevel","error","-y","-ss","2","-i",str(OUT),"-frames:v","1",str(OUT.with_name("application-walkthrough-poster.png"))],check=True)
print(OUT.name, OUT.stat().st_size)
