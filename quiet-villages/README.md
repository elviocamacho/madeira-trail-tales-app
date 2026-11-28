# Quiet villages (card C08 · Over-Tourism)

> **PT:** Lista de vilas e freguesias calmas da Madeira e do Porto Santo, para a app encaminhar caminhantes para fora dos sítios cheios. O editor (`editor.html`) permite criar e corrigir vilas e exportar `data/villages.js` para a Amanda carregar na app da equipa.

14 quieter villages and parishes, each with EN/PT texts, coordinates, a calm level, the crowded icon it takes pressure off and, where it fits, its link to one of the team's four trails. Nothing here changes the team app.

| Village | Municipality | Calm | Trail pack | Instead of |
| --- | --- | --- | --- | --- |
| Ribeira da Janela | Porto Moniz | 3 | janela (PR 15) | Fanal |
| Seixal | Porto Moniz | 2 | janela (PR 15) | Porto Moniz pools |
| Achadas da Cruz | Porto Moniz | 3 | – | Cabo Girão skywalk |
| Ponta do Pargo | Calheta | 3 | – | Ponta de São Lourenço at sunset |
| Paul do Mar | Calheta | 2 | – | Câmara de Lobos harbour |
| Jardim do Mar | Calheta | 2 | – | Calheta sand beach |
| Fajã dos Padres | Câmara de Lobos | 2 | – | Cabo Girão skywalk |
| Serra de Água | Ribeira Brava | 3 | laurel (PR 22) | Pico do Arieiro |
| Ponta Delgada | São Vicente | 3 | laurel (PR 22) | Porto Moniz pools |
| Boaventura | São Vicente | 3 | laurel (PR 22) | Santana thatched houses |
| Arco de São Jorge | Santana | 3 | – | Monte Palace gardens |
| São Jorge | Santana | 3 | – | Santana thatched houses |
| Porto da Cruz | Machico | 2 | larano | PR 8 Ponta de São Lourenço |
| Camacha | Porto Santo | 3 | ps | Porto Santo beach in August |

Calm: **3** very quiet · **2** quiet most of the time (busy on summer afternoons or with surfers) · **1** busy at peak times.

## Files

- `villages.json`: the list (source of truth).
- `app/data/villages.js`: the file for the team app (`window.VILLAGES = [...]`, same style as `data/community.js`).
- `editor.html`: opens offline in any browser. List, form, schematic map (click to place a village), checks for missing texts, export to `villages.js` or JSON, import, and the hand-off to Amanda. Changes stay in that browser until you export.
- `editor_src.html` + `build.py`: `python3 build.py` rebuilds `app/data/villages.js` and `editor.html` from `villages.json`.

## Hand-off to Amanda

1. Export `villages.js` from the editor (or take `app/data/villages.js`).
2. Upload it to `data/` in her fork (`amandatobin/madeira-trail-tales`) on a new branch, e.g. `quiet-villages`, then open a pull request to `main` in the team's way.
3. In the app, load it in `index.html` before `app.js`: `<script src="data/villages.js"></script>`. The list is in `window.VILLAGES`.

## Watch out

- Coordinates are the OpenStreetMap place point of each village (checked 2026-11-28); they mark the village, **not a trailhead**.
- `photo` points to `img/vilas/`; credits and licences are in `img/vilas/CREDITOS.md`.
- Every entry is `draft`: check opening hours, prices (cable cars, rose garden) and festival dates before promising anything.
- Ponta Delgada fills up for the Senhor Bom Jesus pilgrimage (late August to early September): don't send walkers then.
- Sources are in each entry's `sources`.
