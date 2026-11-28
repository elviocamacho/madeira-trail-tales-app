#!/usr/bin/env python3
"""Sticker art for the 15 story chapters of Madeira Trail Tales.
Writes src/<id>.svg (source), art/<id>.png (512 square, full bleed: this is what
window.STICKER_ART[id] expects, the app clips it to a circle) and
die-cut/<id>.png (1024, round, cream border, transparent corners: for print or posts).
Original vector art, drawn for this project."""
import os, sys, asyncio, json
INK, CREAM, SAGE, GOLD, ORANGE, WINE, SKY = '#0d3c35', '#e7e0d2', '#9abea5', '#f3c46b', '#e8742c', '#7a1f2b', '#2c6a72'
HERE = os.path.dirname(os.path.abspath(__file__))
FONTS = os.path.join(HERE, '..', '02-comunicacao', 'fonte', 'fonts')

def leaf(x, y, rot, s=1, fill=SAGE):
    return f'<g transform="translate({x} {y}) rotate({rot}) scale({s})"><path d="M0 0 C18 -14 18 -46 0 -64 C-18 -46 -18 -14 0 0Z" fill="{fill}"/><path d="M0 -4 L0 -56" stroke="{INK}" stroke-width="2" opacity=".55"/></g>'
def pine(x, y, s=1, fill=SAGE):
    return f'<g transform="translate({x} {y}) scale({s})"><rect x="-5" y="-6" width="10" height="26" fill="{CREAM}"/><path d="M0 -92 L28 -44 L14 -44 L36 -10 L-36 -10 L-14 -44 L-28 -44Z" fill="{fill}"/></g>'

E = {}
# --- Laurel & Lava (PR 22)
import math
def _wreath():
    out=[]
    for i in range(16):
        a=i*(2*math.pi/16)-1.2
        for side,off in ((0,-30),(1,30)):
            r=112+(8 if side else -8)
            out.append(leaf(256+r*math.cos(a), 262+r*math.sin(a), math.degrees(a)+180+off, 0.9, SAGE if side else '#6f9d84'))
    out.append(''.join(f'<circle cx="{256+112*math.cos(a)}" cy="{262+112*math.sin(a)}" r="7" fill="{WINE}"/>' for a in [i*0.9+0.2 for i in range(7)]))
    return ''.join(out)
E['pr-22-h1'] = _wreath() + f'<circle cx="256" cy="262" r="34" fill="{GOLD}"/><path d="M240 262 h32 M256 246 v32" stroke="{INK}" stroke-width="5" opacity=".4" stroke-linecap="round"/>'
E['pr-22-h2'] = ''.join(f'<ellipse cx="256" cy="262" rx="{r}" ry="{r*0.92}" fill="none" stroke="{c}" stroke-width="{w}"/>' for r,c,w in [(128,CREAM,8),(104,GOLD,6),(82,'#c8693f',6),(60,GOLD,6),(38,'#c8693f',6)]) + \
    f'<circle cx="256" cy="262" r="14" fill="{GOLD}"/><path d="M256 262 L372 226" stroke="{INK}" stroke-width="4" opacity=".5"/>'
E['pr-22-h3'] = f'<path d="M110 330 L256 200 L402 330Z" fill="{CREAM}"/><rect x="146" y="326" width="220" height="64" fill="{SAGE}"/><rect x="226" y="338" width="60" height="52" rx="30" fill="{INK}"/><circle cx="256" cy="150" r="30" fill="{GOLD}"/>' + ''.join(f'<path d="M{256+d*58*__import__("math").cos(a)} {150+58*__import__("math").sin(a)} L{256+d*76*__import__("math").cos(a)} {150+76*__import__("math").sin(a)}" stroke="{GOLD}" stroke-width="6" stroke-linecap="round"/>' for d in (1,) for a in [i*0.785 for i in range(8)]) + f'<rect x="120" y="396" width="272" height="10" rx="5" fill="{CREAM}" opacity=".7"/>'
E['pr-22-h4'] = f'<path d="M92 380 L222 172 H290 L420 380Z" fill="#2b2420"/><path d="M222 172 H290 L282 196 L262 186 L246 204 L230 190Z" fill="{ORANGE}"/><path d="M256 190 C250 240 270 262 252 300 C240 330 262 350 246 380 H286 C300 340 276 322 292 288 C306 258 280 232 270 190Z" fill="{ORANGE}"/><path d="M256 190 C254 232 262 250 256 280" stroke="{GOLD}" stroke-width="6" fill="none" stroke-linecap="round"/><circle cx="214" cy="140" r="14" fill="{CREAM}" opacity=".8"/><circle cx="240" cy="108" r="20" fill="{CREAM}" opacity=".6"/><circle cx="286" cy="86" r="26" fill="{CREAM}" opacity=".4"/><path d="M80 388 H432" stroke="{CREAM}" stroke-width="8" stroke-linecap="round"/>'
E['pr-22-h5'] = f'<ellipse cx="256" cy="320" rx="150" ry="44" fill="{CREAM}"/><ellipse cx="256" cy="312" rx="118" ry="30" fill="{SAGE}"/><path d="M100 250 L412 184" stroke="{CREAM}" stroke-width="7" stroke-linecap="round"/>' + ''.join(f'<rect x="{x}" y="{y}" width="42" height="42" rx="8" fill="#8a3b2a" transform="rotate(-12 {x+21} {y+21})"/>' for x,y in [(148,208),(206,194),(264,180),(322,166)]) + leaf(256,330,0,1.0,GOLD)+leaf(222,334,-60,.8,GOLD)+leaf(292,334,60,.8,GOLD)
# --- Between Witches and Toasts (PR 15)
E['pr-15-h1'] = f'<circle cx="340" cy="150" r="58" fill="{GOLD}"/><circle cx="364" cy="136" r="52" fill="{INK}"/><rect x="236" y="190" width="14" height="210" fill="{CREAM}"/><path d="M250 208 H330 L352 228 L330 248 H250Z" fill="{SAGE}"/><path d="M236 276 H170 L148 296 L170 316 H236Z" fill="{SAGE}"/><path d="M214 192 L243 104 L272 192Z" fill="{CREAM}"/><path d="M196 196 H290 V206 H196Z" fill="{CREAM}"/><path d="M222 176 H264" stroke="{INK}" stroke-width="6" opacity=".5"/><path d="M118 410 H394" stroke="{CREAM}" stroke-width="8" stroke-linecap="round"/><g fill="{ORANGE}"><circle cx="380" cy="330" r="7"/><circle cx="404" cy="330" r="7"/></g>'
E['pr-15-h2'] = f'<path d="M180 120 H332 C340 220 316 268 256 276 C196 268 172 220 180 120Z" fill="{CREAM}" opacity=".35"/><path d="M186 176 H326 C326 232 306 262 256 270 C206 262 186 232 186 176Z" fill="{WINE}"/><rect x="249" y="274" width="14" height="96" fill="{CREAM}"/><ellipse cx="256" cy="382" rx="62" ry="12" fill="{CREAM}"/>' + ''.join(leaf(256+d*104*__import__('math').cos(a), 118+34*__import__('math').sin(a)*0, rot, .8, SAGE) for d,a,rot in [(1,0.0,70),(-1,0.0,-70),(1,0.3,40),(-1,0.3,-40)]) + ''.join(f'<circle cx="{x}" cy="{y}" r="15" fill="#5d2a6b"/>' for x,y in [(220,92),(250,86),(282,92),(236,112),(268,112),(252,134)])
# --- From Cliff to Glass (Larano)
E['larano-h1'] = f'<path d="M60 330 L60 170 L190 150 L230 200 L200 250 L230 300 L200 330Z" fill="#6b5a4a"/><path d="M60 170 L190 150 L230 200 L130 214Z" fill="#8a7765"/><path d="M60 340 H452 V400 H60Z" fill="{SKY}"/><path d="M80 372 q30 -16 60 0 t60 0 t60 0 t60 0 t60 0" stroke="{CREAM}" stroke-width="5" fill="none" stroke-linecap="round"/><g stroke="{CREAM}" stroke-width="7" stroke-linecap="round" fill="none"><path d="M270 180 H400 q24 0 24 -22 t-26 -22"/><path d="M290 226 H430 q26 0 26 24 t-28 24"/><path d="M262 276 H360 q20 0 20 18 t-20 18"/></g><path d="M232 200 l-14 -52 l30 34z" fill="{GOLD}"/>'
E['larano-h2'] = f'<path d="M256 120 C330 120 372 170 372 250 C372 330 330 390 256 390 C182 390 140 330 140 250 C140 170 182 120 256 120Z" fill="#8a5a3a"/><path d="M256 120 C300 130 330 168 330 250 C330 330 300 380 256 390" fill="none" stroke="#a87650" stroke-width="10"/><rect x="236" y="78" width="40" height="52" rx="10" fill="#6b4329"/><path d="M146 200 C100 150 140 100 196 100 H316 C372 100 412 150 366 200" fill="none" stroke="{CREAM}" stroke-width="12" stroke-linecap="round"/><path d="M168 292 H344 M164 330 H348" stroke="#6b4329" stroke-width="6" opacity=".6"/><circle cx="256" cy="226" r="24" fill="{WINE}"/>'
E['larano-h3'] = f'<rect x="176" y="190" width="160" height="200" fill="#8a3b2a"/><path d="M176 190 H336 L316 160 H196Z" fill="#6b2a1d"/><rect x="226" y="80" width="60" height="112" fill="#8a3b2a"/><rect x="220" y="72" width="72" height="18" fill="#6b2a1d"/><g fill="{GOLD}"><rect x="204" y="226" width="28" height="36" rx="14"/><rect x="280" y="226" width="28" height="36" rx="14"/></g><rect x="236" y="320" width="40" height="70" rx="20" fill="{INK}"/><g fill="{CREAM}" opacity=".9"><circle cx="256" cy="48" r="22"/><circle cx="296" cy="30" r="28" opacity=".75"/><circle cx="346" cy="18" r="22" opacity=".55"/></g><path d="M120 400 H392" stroke="{CREAM}" stroke-width="8" stroke-linecap="round"/><path d="M96 330 h40 M96 350 h30" stroke="{GOLD}" stroke-width="6" stroke-linecap="round"/>'
E['larano-h4'] = ''.join(f'<rect x="{x}" y="{y}" width="16" height="{h}" rx="6" fill="{SAGE}" transform="rotate({r} {x+8} 400)"/><path d="M{x} {y+40} h16 M{x} {y+90} h16" stroke="{INK}" stroke-width="3" opacity=".5" transform="rotate({r} {x+8} 400)"/>' for x,y,h,r in [(120,100,300,-8),(150,80,320,-2),(180,110,290,5)]) + f'<path d="M262 170 H400 C400 240 380 282 331 290 C282 282 262 240 262 170Z" fill="{WINE}" opacity=".95"/><path d="M262 170 H400" stroke="{CREAM}" stroke-width="8"/><rect x="324" y="292" width="14" height="82" fill="{CREAM}"/><ellipse cx="331" cy="382" rx="54" ry="11" fill="{CREAM}"/><path d="M104 404 H410" stroke="{CREAM}" stroke-width="8" stroke-linecap="round"/>' + leaf(190,110,-20,.9,SAGE)+leaf(170,100,-55,.8,SAGE)
# --- The Other Island (Porto Santo)
E['ps-h1'] = f'<rect x="150" y="150" width="130" height="220" fill="{CREAM}"/><path d="M150 150 v-34 h24 v22 h22 v-22 h24 v22 h22 v-22 h24 v34Z" fill="{CREAM}"/><rect x="198" y="270" width="34" height="100" rx="17" fill="{INK}"/><rect x="198" y="198" width="22" height="40" rx="11" fill="{INK}"/><path d="M290 310 L416 276 l10 26 -126 40Z" fill="#3a3330"/><circle cx="300" cy="332" r="22" fill="#6b5a4a"/><circle cx="300" cy="332" r="9" fill="{GOLD}"/><g fill="{ORANGE}"><path d="M430 262 l30 -20 -8 36z"/></g><path d="M110 380 H400" stroke="{SAGE}" stroke-width="8" stroke-linecap="round"/>'
E['ps-h2'] = pine(160,350,1.15,SAGE)+pine(256,340,1.7,CREAM)+pine(352,350,1.15,SAGE)+f'<path d="M96 372 H416" stroke="{GOLD}" stroke-width="8" stroke-linecap="round"/><path d="M214 392 h84" stroke="{CREAM}" stroke-width="5" stroke-linecap="round" opacity=".6"/><circle cx="400" cy="130" r="28" fill="{GOLD}"/>'
E['ps-h3'] = ''.join(f'<path d="M{x} {top} l23 -13 l23 13 v{h} l-23 13 l-23 -13Z" fill="{c}"/><path d="M{x} {top} l23 -13 l23 13 l-23 13Z" fill="{CREAM}" opacity=".35"/>' for x,top,h,c in [(104,230,150,'#2f3a3d'),(150,200,190,'#3b494c'),(196,160,230,'#2f3a3d'),(242,120,270,'#3b494c'),(288,170,220,'#2f3a3d'),(334,210,180,'#3b494c'),(380,250,140,'#2f3a3d')]) + f'<path d="M80 400 H432" stroke="{SAGE}" stroke-width="8" stroke-linecap="round"/><circle cx="410" cy="110" r="26" fill="{GOLD}"/>'
E['ps-h4'] = f'<ellipse cx="256" cy="290" rx="148" ry="98" fill="#b9854a"/><ellipse cx="256" cy="278" rx="148" ry="98" fill="#d9a35e"/><ellipse cx="256" cy="278" rx="126" ry="80" fill="none" stroke="#b9854a" stroke-width="5" stroke-dasharray="2 14" stroke-linecap="round"/><g stroke="#b9854a" stroke-width="6" stroke-linecap="round"><path d="M200 258 h28 M276 244 h30 M232 304 h34 M300 296 h22 M176 296 h20"/></g><rect x="232" y="150" width="62" height="40" rx="10" fill="{GOLD}" transform="rotate(-14 263 170)"/><path d="M230 160 q22 -8 60 6" stroke="{CREAM}" stroke-width="4" fill="none" opacity=".7"/><g fill="{CREAM}" opacity=".85"><circle cx="400" cy="140" r="12"/><circle cx="420" cy="108" r="9"/></g>'

NAMES = {
 'pr-22-h1': 'The Plateau of Laurels', 'pr-22-h2': 'Madeira Mahogany', 'pr-22-h3': 'Where the Pilgrims Rest',
 'pr-22-h4': '890,000 Years of Lava', 'pr-22-h5': 'The Laurel Table', 'pr-15-h1': 'The Witches’ Crossroads',
 'pr-15-h2': 'The Toast of Bacchus', 'larano-h1': 'The Mouth of Risk', 'larano-h2': 'The Wine Carriers',
 'larano-h3': 'Steam Since 1927', 'larano-h4': 'From Cliff to Glass', 'ps-h1': 'The Castle That Was a Refuge',
 'ps-h2': 'A Forest Planted by Hand', 'ps-h3': 'Basalt Prisms', 'ps-h4': 'The Original Bolo do Caco'}

def svg(id, die=False):
    body = E[id]
    n = id.split('-h')[-1]
    bg = f'<rect width="512" height="512" fill="{INK}"/>'
    if die:
        bg = f'<circle cx="256" cy="256" r="256" fill="{CREAM}"/><circle cx="256" cy="256" r="236" fill="{INK}"/>'
    ring = f'<circle cx="256" cy="256" r="{222 if die else 236}" fill="none" stroke="{GOLD}" stroke-width="4" opacity=".9"/>'
    badge = f'<circle cx="256" cy="448" r="28" fill="{GOLD}"/><text x="256" y="460" text-anchor="middle" font-family="Young Serif" font-size="36" fill="{INK}">{n}</text>'
    clip = f'<clipPath id="c"><circle cx="256" cy="256" r="{236 if die else 256}"/></clipPath>'
    return f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512" width="512" height="512"><title>{NAMES[id]}</title><defs>{clip}</defs>{bg}<g clip-path="url(#c)"><g transform="translate(256 244) scale(.92) translate(-256 -256)">{body}</g>{badge}</g>{ring}</svg>'

async def render():
    from playwright.async_api import async_playwright
    css = "@font-face{font-family:'Young Serif';src:url('file://%s/YoungSerif-Regular.ttf')}" % os.path.abspath(FONTS)
    async with async_playwright() as p:
        b = await p.chromium.launch(); pg = await b.new_page(viewport={'width': 1024, 'height': 1024})
        for kind, die, size, outdir in [('art', False, 512, 'art'), ('die', True, 1024, 'die-cut')]:
            os.makedirs(os.path.join(HERE, outdir), exist_ok=True)
            for id in E:
                html = f"<style>{css}html,body{{margin:0;background:transparent}}svg{{width:{size}px;height:{size}px;display:block}}</style>" + svg(id, die)
                await pg.set_viewport_size({'width': size, 'height': size}); await pg.set_content(html); await pg.evaluate('document.fonts.ready')
                await pg.screenshot(path=os.path.join(HERE, outdir, id + '.png'), omit_background=True, clip={'x':0,'y':0,'width':size,'height':size})
        await b.close()

if __name__ == '__main__':
    os.makedirs(os.path.join(HERE, 'src'), exist_ok=True)
    for id in E: open(os.path.join(HERE, 'src', id + '.svg'), 'w').write(svg(id, True))
    asyncio.run(render())
    js = "/* Sticker art for the story chapters (window.STICKER_ART[stop id] = image URL). Generated by make_stickers.py */\nwindow.STICKER_ART = Object.assign(window.STICKER_ART || {}, " + json.dumps({id: f'img/stickers/{id}.png' for id in E}, indent=2) + ");\n"
    open(os.path.join(HERE, 'sticker-art.js'), 'w').write(js)
    print(len(E), 'stickers')
