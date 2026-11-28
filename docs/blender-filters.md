# Blender scripts for the camera-filter props

Blender Python scripts that render the transparent props used by the camera filters (vine crown, wine glass, foggy forest backdrop) with one shared look: same lights, camera and AgX colour setup, so every prop matches.

## What is in the set

- common.py: shared helpers (reset scene, materials, camera, lights, smooth shading, render).
- Vine crown and wine glass: the glass is a two-pass composite so it stays see-through.
- Foggy forest backdrop.
- Crop script: puts the anchor point where drawAsset expects it.

## Run

1. pip install bpy pillow (Blender 5.3 as a Python module, Python 3.13).
2. Run the scene script. Set PREVIEW=1 for a fast test pass (8 samples, half resolution).
3. Use the crop script, then copy the PNGs to the folder the filter loads.

A Google Colab notebook (madeira-filtros-blender.ipynb) runs the same scripts without installing anything locally. It was prepared but has not been run on Colab yet.

## Related

The PR 15 and Larano stickers reuse the wine glass and vine crown renders (see docs/stickers.md).

## Note

The Colab notebook is in blender/ and embeds the filter scripts. The sticker scenes are in stickers/blender/.
