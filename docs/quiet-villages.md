# Quiet villages (card C08, Over-Tourism)

14 quieter villages and parishes of Madeira and Porto Santo, each with EN/PT texts, coordinates, a calm level, the crowded icon it takes pressure off and, where it fits, its link to one of the team's four trails. The app uses the list to send walkers away from the crowded levadas and viewpoints.

PT: lista de vilas e freguesias calmas da Madeira e do Porto Santo, para a app encaminhar caminhantes para fora dos sítios cheios.

| Village | Municipality | Calm | Trail pack | Instead of |
| --- | --- | --- | --- | --- |
| Ribeira da Janela | Porto Moniz | 3 | janela (PR 15) | Fanal |
| Seixal | Porto Moniz | 2 | janela (PR 15) | Porto Moniz pools |
| Achadas da Cruz | Porto Moniz | 3 | none | Cabo Girão skywalk |
| Ponta do Pargo | Calheta | 3 | none | Ponta de São Lourenço at sunset |
| Paul do Mar | Calheta | 2 | none | Câmara de Lobos harbour |
| Jardim do Mar | Calheta | 2 | none | Calheta sand beach |
| Fajã dos Padres | Câmara de Lobos | 2 | none | Cabo Girão skywalk |
| Serra de Água | Ribeira Brava | 3 | laurel (PR 22) | Pico do Arieiro |
| Ponta Delgada | São Vicente | 3 | laurel (PR 22) | Porto Moniz pools |
| Boaventura | São Vicente | 3 | laurel (PR 22) | Santana thatched houses |
| Arco de São Jorge | Santana | 3 | none | Monte Palace gardens |
| São Jorge | Santana | 3 | none | Santana thatched houses |
| Porto da Cruz | Machico | 2 | larano | PR 8 Ponta de São Lourenço |
| Camacha | Porto Santo | 3 | ps | Porto Santo beach in August |

Calm: 3 very quiet, 2 quiet most of the time (busy on summer afternoons or with surfers), 1 busy at peak times.

## Data format

Each village has: id, name, municipality, island, lat, lon, coords (source or estimate), photo, population, calm, type, pack, instead (en, pt), summary, highlights, taste, quietTip, access, care, sources, status (draft or checked). The list is loaded as window.VILLAGES, in the same style as data/community.js.

## Watch out

- Coordinates are the OpenStreetMap place point of each village (checked 2026-11-28). They mark the village, not a trailhead: do not use them for navigation on a trail.
- Photos are in img/vilas/ (Wikimedia Commons); credits and licences are in img/vilas/CREDITOS.md and must be shown where a photo is used.
- Every entry is draft: check opening hours, prices and festival dates before promising anything.
- Ponta Delgada fills up for the Senhor Bom Jesus pilgrimage (late August to early September): do not send walkers then.
- Sources are in each entry.

## In this repository

The list, the offline editor and the build script are in quiet-villages/. index.html loads data/villages.js, so the list is available as window.VILLAGES. No screen shows it yet.
