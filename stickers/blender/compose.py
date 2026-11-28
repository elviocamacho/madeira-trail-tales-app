"""Turns the Blender renders (out/<id>-raw.png) into the sticker files.
art/<id>.png       512 x 512 full bleed, ring + chapter number (what window.STICKER_ART[id] expects)
die-cut/<id>.png   512 x 512 round, cream border, transparent corners
Two stickers add the user's own glass / vine-crown renders (assets/) on top of a Blender backdrop."""
import os, sys
from PIL import Image, ImageDraw, ImageFont, ImageFilter
HERE = os.path.dirname(os.path.abspath(__file__)); ROOT = os.path.dirname(HERE)
RAW = os.environ.get('STK_OUT', os.path.join(HERE, 'out'))
BG = (14, 72, 65); GOLD = (243, 196, 107); CREAM = (231, 224, 210)
FONT = ImageFont.truetype(os.path.join(ROOT, '..', '02-comunicacao', 'fonte', 'fonts', 'YoungSerif-Regular.ttf'), 34)
IDS = ['pr-22-h1','pr-22-h2','pr-22-h3','pr-22-h4','pr-22-h5','pr-15-h1','pr-15-h2','larano-h1','larano-h2','larano-h3','larano-h4','ps-h1','ps-h2','ps-h3','ps-h4']
def raw(id):
    if id == 'pr-15-h2':   # glass of wine framed by the vine crown
        im = Image.new('RGB', (512, 512), BG); v = Image.open(os.path.join(HERE, 'assets', 'vine-crown.png')).convert('RGBA'); g = Image.open(os.path.join(HERE, 'assets', 'wine-glass.png')).convert('RGBA')
        v = v.resize((470, int(470 * v.height / v.width))); im.paste(v, (21, 30), v)
        g = g.resize((int(300 * g.width / g.height), 300)); im.paste(g, ((512 - g.width) // 2, 140), g); return im
    im = Image.open(os.path.join(RAW, id + '-raw.png')).convert('RGB')
    if id == 'larano-h4':  # sugar cane + a glass of wine
        g = Image.open(os.path.join(HERE, 'assets', 'wine-glass.png')).convert('RGBA'); g = g.resize((int(250 * g.width / g.height), 250)); im.paste(g, (290, 190), g)
    return im
def vignette(im):
    m = Image.new('L', im.size, 0); d = ImageDraw.Draw(m); d.ellipse((-60, -60, 572, 572), fill=255); m = m.filter(ImageFilter.GaussianBlur(70))
    dark = Image.new('RGB', im.size, (6, 40, 36)); return Image.composite(im, dark, m)
def badge(im, id):
    d = ImageDraw.Draw(im); d.ellipse((6, 6, 506, 506), outline=GOLD, width=4)
    n = id.split('-h')[-1]; d.ellipse((226, 452, 286, 504), fill=GOLD); w = d.textlength(n, font=FONT); d.text((256 - w / 2, 455), n, font=FONT, fill=(13, 60, 53)); return im
os.makedirs(os.path.join(ROOT, 'art'), exist_ok=True); os.makedirs(os.path.join(ROOT, 'die-cut'), exist_ok=True)
for id in IDS:
    im = badge(vignette(raw(id)), id); im.save(os.path.join(ROOT, 'art', id + '.png'))
    m = Image.new('L', (512, 512), 0); ImageDraw.Draw(m).ellipse((0, 0, 511, 511), fill=255)
    die = Image.new('RGBA', (512, 512), (0, 0, 0, 0)); ring = Image.new('RGBA', (512, 512), CREAM + (255,)); die.paste(ring, (0, 0), m)
    inner = im.resize((476, 476)); mi = Image.new('L', (476, 476), 0); ImageDraw.Draw(mi).ellipse((0, 0, 475, 475), fill=255); die.paste(inner.convert('RGBA'), (18, 18), mi)
    die.save(os.path.join(ROOT, 'die-cut', id + '.png'))
print(len(IDS), 'stickers')
