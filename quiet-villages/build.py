"""Build data/villages.js (the file the team app reads) from villages.json.

    python3 build.py            # writes app/data/villages.js next to this script

The editor (editor.html) produces the same file in the browser, so either way works.
"""
import json, pathlib

HERE = pathlib.Path(__file__).parent
HEADER = """/* Madeira Trail Tales · Quiet villages (card C08 · Over-Tourism).
   Hand-edited list of quieter villages and parishes to send walkers to instead of crowded icons.
   Generated from 07-quiet-villages/villages.json (mentor repo) or with 07-quiet-villages/editor.html.

   FIELDS
   - id, name, municipality, island
   - lat, lon        coords: 'source' (OpenStreetMap place point) or 'estimate' (planning only, NOT for navigation)
   - photo           image in the app repo (credits and licences: img/vilas/CREDITOS.md)
   - population      { value, year, note } or null
   - calm            1 = can get busy at peak times, 2 = quiet most of the time, 3 = very quiet
   - type            coast | fishing | valley | mountain | cliff | farming | fajã | garden | heritage
   - pack            one of the team's four trails (larano, laurel, ps, janela) or null
   - instead         the crowded icon this village takes pressure off
   - summary, highlights[], taste, quietTip, access, care   all { en, pt }
   - sources[]       links (or briefing files in the mentor repo)
   - status          draft | checked
   Every value is a PROPOSAL for the demo, to be checked before launch. */

window.VILLAGES = """


def build(src=HERE / 'villages.json', dst=HERE / 'app' / 'data' / 'villages.js'):
    data = json.loads(src.read_text(encoding='utf-8'))
    ids = [v['id'] for v in data]
    assert len(ids) == len(set(ids)), 'duplicate id'
    for v in data:
        for key in ('summary', 'quietTip', 'access', 'care', 'taste', 'instead'):
            assert v.get(key) is None or set(v[key]) == {'en', 'pt'}, (v['id'], key)
        assert -90 <= v['lat'] <= 90 and -180 <= v['lon'] <= 180, v['id']
    dst.parent.mkdir(parents=True, exist_ok=True)
    dst.write_text(HEADER + json.dumps(data, ensure_ascii=False, indent=2) + ';\n', encoding='utf-8')
    print(dst, len(data), 'villages')
    # the editor carries the same data and header, so its export is byte-identical to this file
    page = (HERE / 'editor_src.html').read_text(encoding='utf-8')
    page = page.replace('__DATA__', json.dumps(data, ensure_ascii=False).replace('<', '\\u003c'))
    page = page.replace('__HEADER__', json.dumps(HEADER, ensure_ascii=False).replace('<', '\\u003c'))
    (HERE / 'editor.html').write_text(page, encoding='utf-8')
    print(HERE / 'editor.html')


if __name__ == '__main__':
    build()
