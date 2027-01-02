#!/usr/bin/env python3
"""Lane 4al store graphics candidates. Outside the bundle: docs only,
nothing here is require()d by the app. Derives from approved source art
only (assets/icon.png, assets/hero-network.jpg, assets/hero-eschool.jpg).
No generated substitute person, no invented claim. Brand text on
candidate C is the exact store title from src/publicCopy.ts plus the
exact hashtags from app.json description. Re-run: python3 this file.
"""
import hashlib, json, os
from PIL import Image, ImageDraw, ImageFilter, ImageFont

ROOT = os.path.join(os.path.dirname(__file__), '..', '..')
OUT = os.path.dirname(__file__)
def sha(p): return hashlib.sha256(open(p,'rb').read()).hexdigest()
def spec(p):
    im = Image.open(p)
    return {"file": os.path.basename(p), "width": im.width, "height": im.height,
            "mode": im.mode, "format": im.format, "bytes": os.path.getsize(p),
            "sha256": sha(p)}

# Icon A: direct 512 export, RGB -> RGBA opaque (32-bit PNG with alpha).
icon_src = Image.open(os.path.join(ROOT,'assets/icon.png')).convert('RGB')
assert icon_src.size == (1024,1024)
a = icon_src.resize((512,512), Image.LANCZOS).convert('RGBA')
a_path = os.path.join(OUT,'icon-512-a-direct.png'); a.save(a_path, optimize=True)

# Icon B: padded safe-zone variant, art at 448 centered on source corner
# colour (5,5,5) sampled exact, rings clear of any rounded mask.
bg = icon_src.getpixel((0,0))
b = Image.new('RGBA',(512,512), bg+(255,))
b.paste(icon_src.resize((448,448), Image.LANCZOS).convert('RGBA'),(32,32))
b_path = os.path.join(OUT,'icon-512-b-padded.png'); b.save(b_path, optimize=True)

# Feature crops: 1080x608 -> crop 1080x527 (2.048 ratio) -> 1024x500 RGB.
def feature(src_name, y0, out_name):
    src = Image.open(os.path.join(ROOT,'assets',src_name)).convert('RGB')
    assert src.size == (1080,608)
    crop = src.crop((0,y0,1080,y0+527)).resize((1024,500), Image.LANCZOS)
    p = os.path.join(OUT,out_name); crop.save(p, optimize=True)
    return p, crop

fa_path, fa = feature('hero-network.jpg', 20, 'feature-1024x500-a-network.png')
fb_path, _  = feature('hero-eschool.jpg', 10, 'feature-1024x500-b-eschool.png')

# Feature C: network crop + bottom scrim + exact brand text only.
c = fa.copy()
scrim = Image.new('L',(1024,500),0); d = ImageDraw.Draw(scrim)
for y in range(330,500):
    d.line([(0,y),(1024,y)], fill=int(200*(y-330)/170))
c = Image.composite(Image.new('RGB',(1024,500),(5,5,13)), c, scrim.filter(ImageFilter.GaussianBlur(8)))
d = ImageDraw.Draw(c)
bold = '/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf'
reg  = '/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf'
title, tags = 'The E Network', '#AerickM #DoughDirty'
f1 = ImageFont.truetype(bold, 64); f2 = ImageFont.truetype(reg, 30)
for text, font, y, fill in [(title,f1,348,(255,196,0)), (tags,f2,428,(235,235,245))]:
    w = d.textbbox((0,0),text,font=font)[2]
    d.text(((1024-w)//2+2,y+2),text,font=font,fill=(0,0,0))
    d.text(((1024-w)//2,y),text,font=font,fill=fill)
fc_path = os.path.join(OUT,'feature-1024x500-c-network-title.png'); c.save(fc_path, optimize=True)

manifest = {
  "status": "candidates-held-aerick-visual-pick-not-uploaded",
  "lane": "4al", "date": "2027-01-01",
  "gate": "Aerick visual pick, then upload in Play Console Step 9 only; app icon in assets/ unchanged either way.",
  "sources": [spec(os.path.join(ROOT,'assets',n)) for n in ('icon.png','hero-network.jpg','hero-eschool.jpg')],
  "candidates": [spec(p) for p in (a_path,b_path,fa_path,fb_path,fc_path)],
}
with open(os.path.join(OUT,'manifest.json'),'w') as f: json.dump(manifest,f,indent=2); f.write('\n')
for row in manifest['sources']+manifest['candidates']: print(row)
