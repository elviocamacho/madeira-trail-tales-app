# Sticker art for the story chapters

15 stickers, one per story chapter (the sticker id is the chapter id in data/stories.js). Realistic 3D renders made in Blender 5.3 (Cycles, same light and AgX look as the camera-filter props), original procedural models, no third-party assets. Two of them (pr-15-h2 and larano-h4) reuse the wine-glass and vine-crown renders from the filter scripts.

## Ids

- Laurel & Lava (PR 22): pr-22-h1 to pr-22-h5
- Between Witches and Toasts (PR 15): pr-15-h1 to pr-15-h2
- From Cliff to Glass (Vereda do Larano): larano-h1 to larano-h4
- The Other Island (Porto Santo): ps-h1 to ps-h4

## Formats

| Kind | Size | Use |
| --- | --- | --- |
| art/<id>.png | 512 x 512, full bleed, gold ring and chapter number | what window.STICKER_ART[id] expects; the share card clips it to a circle |
| die-cut/<id>.png | 512 x 512, round, cream border, transparent corners | print, posts, the album |

Palette: ink #0d3c35, cream #e7e0d2, sage #9abea5, gold #f3c46b.

## How to plug in

Already done in this repository: the art is in img/stickers/ and index.html loads stickers/sticker-art.js before community.js. It sets window.STICKER_ART so each stop id points to img/stickers/<id>.png.

## Regenerate

Scenes are Blender Python (pip install bpy pillow). stickers3d.py holds the 14 scenes, compose.py builds the final art and die-cut files. PREVIEW=1 gives a fast low-quality pass. Any sticker can be restyled as long as ids and file names stay the same.

## Honest note

These are clean stylised 3D models, not photographs. Places such as the cliff and the pines read as models. Real photos need the team's own pictures or openly licensed ones with the licence checked.

The art is in img/stickers/, the die-cut and flat versions and the Blender scripts are in stickers/. index.html already loads stickers/sticker-art.js.
