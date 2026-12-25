"""python3 tools/sheet.py out.jpg cols t t t ... : joins stills"""
import sys; from PIL import Image
o,c,*T=sys.argv[1:]; c=int(c); I=[Image.open(f"out/stills/{float(t):05.2f}.jpg") for t in T]; w,h=I[0].size; k=1600/(c*w) if c*w>1600 else 1; w2,h2=int(w*k),int(h*k); r=-(-len(I)//c); S=Image.new("RGB",(c*w2,r*h2))
for i,x in enumerate(I): S.paste(x.resize((w2,h2),Image.LANCZOS),(i%c*w2,i//c*h2))
S.save(o,quality=88); print(S.size)
