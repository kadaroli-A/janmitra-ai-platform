"""Extract public organisation/address facts from TACTV's published 2022 PDF.
Archive addresses are not real-time operating status; source and current locator
are displayed alongside every result. Run with the downloaded original PDF.
"""
import json, sys
from pathlib import Path
import pdfplumber
SOURCE="https://www.tactv.in/pdf/csc-centres.pdf"
# Re-index legacy district headings to modern districts for named places only.
# Cross-check: the district revenue administration pages listed in the UI.
DISTRICT_UPDATES={
 "Chengalpattu": [173,174,175,176,178,181,182,183,184,185,187,188,189],
 "Ranipet": [460,461,462,470,472,475,481],
 "Tirupattur": [457,458,471,476,477,478],
 "Kallakurichi": [482,485,486,490,492,493],
 "Tenkasi": [378,381,383,389,391,392,393,394,395,396,397,400],
 "Mayiladuthurai": [236,237,241,242,243],
}
updated={i:d for d,ids in DISTRICT_UPDATES.items() for i in ids}
rows=[]
with pdfplumber.open(sys.argv[1]) as p:
 for n,page in enumerate(p.pages,1):
  for table in page.extract_tables():
   for r in table:
    if r[0] and r[0].isdigit():
     i=int(r[0]);old,taluk,address=[' '.join(x.split()) for x in r[1:]]
     rows.append([i,updated.get(i,old),taluk,address,n,old])
assert [r[0] for r in rows]==list(range(1,512))
assert len(set(x[1] for x in rows))==38
assert all(x[2] and x[3] for x in rows)
out=Path(__file__).resolve().parents[1]/'frontend'/'esevai-directory.js'
out.write_text("// Public TACTV list (17 Nov 2022), historic operating locations; not a live registry.\nconst ESEVAI_DIRECTORY = "+json.dumps(rows,ensure_ascii=False,separators=(',',':'))+";\n")
print(len(rows),len(set(x[1] for x in rows)),out)
