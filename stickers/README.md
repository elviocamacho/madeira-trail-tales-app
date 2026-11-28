# Sticker art for the story chapters (for Alexis)

15 stickers, one per story chapter (the sticker id is the chapter id in `data/stories.js`). Realistic 3D renders made in
Blender 5.3 (Cycles, same light and AgX look as the camera-filter props), original procedural models, no third-party assets.
Two of them (`pr-15-h2`, `larano-h4`) reuse the wine-glass and vine-crown renders from the filter scripts.

| Folder | What | Use |
| --- | --- | --- |
| `art/<id>.png` | 512 × 512, full bleed, gold ring + chapter number | what `window.STICKER_ART[id]` expects; the share card clips it to a circle |
| `die-cut/<id>.png` | 512 × 512, round, cream border, transparent corners | print, posts, the album |
| `blender/stickers3d.py` | the 14 Blender scenes (`pip install bpy pillow`; `PREVIEW=1` for a fast pass) | regenerate or restyle |
| `blender/compose.py` | turns the renders into `art/` and `die-cut/` | |
| `flat/` | first pass: flat vector icons (SVG sources, art, die-cut) | alternative style |
| `sticker-art.js` | `window.STICKER_ART` map to `img/stickers/<id>.png` | load before `community.js` |

To plug in: copy `art/*.png` to `img/stickers/`, add `sticker-art.js` to `index.html` before `community.js`.
Ids: pr-22-h1..h5 (Laurel & Lava), pr-15-h1..h2 (Between Witches and Toasts), larano-h1..h4 (From Cliff to Glass), ps-h1..h4 (The Other Island).

Honest note: these are clean stylised 3D models, not photographs. Places (the cliff, the pines) read as models; real photos would need
the team's own pictures or openly licensed ones with the licence checked. Alexis can restyle any sticker and keep ids and file names.
