/* Madeira Trail Tales · Quiet villages (card C08 · Over-Tourism).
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

window.VILLAGES = [
  {
    "id": "ribeira-da-janela",
    "name": "Ribeira da Janela",
    "municipality": "Porto Moniz",
    "island": "Madeira",
    "lat": 32.84788,
    "lon": -17.15798,
    "coords": "source",
    "photo": "img/vilas/01_ribeira-da-janela.jpg",
    "population": {
      "value": 200,
      "year": 2021,
      "note": "Census 2021 (about 200)"
    },
    "calm": 3,
    "type": "valley",
    "pack": "janela",
    "instead": {
      "en": "Fanal",
      "pt": "Fanal"
    },
    "summary": {
      "en": "A small valley village at the end of PR 15, on Madeira's longest river, that lost most of its people in the 1960s.",
      "pt": "Uma pequena freguesia no fim do PR 15, junto à ribeira mais comprida da Madeira, que perdeu a maior parte da população nos anos 60."
    },
    "highlights": [
      {
        "en": "The islet with a 'window' at the river mouth",
        "pt": "O ilhéu com uma 'janela' na foz da ribeira"
      },
      {
        "en": "The old barrel path down from the Fanal road (PR 15)",
        "pt": "O antigo caminho dos barris desde a estrada do Fanal (PR 15)"
      },
      {
        "en": "Verdelho vines on the valley terraces",
        "pt": "Vinha de Verdelho nos poios do vale"
      }
    ],
    "taste": {
      "en": "Local Verdelho, with an alcohol-free option",
      "pt": "Verdelho local, com opção sem álcool"
    },
    "quietTip": {
      "en": "Weekdays; the river mouth is calmer in the morning.",
      "pt": "Dias de semana; a foz é mais calma de manhã."
    },
    "access": {
      "en": "Car via the north coast road; PR 15 is one-way, so plan a pick-up.",
      "pt": "Carro pela estrada da costa norte; o PR 15 é só de ida, combine uma recolha."
    },
    "care": {
      "en": "Strong winter currents at the river mouth: stay on the islet walkway.",
      "pt": "Correntes fortes no inverno na foz: fique no passadiço do ilhéu."
    },
    "sources": [
      "trilhos/04-ribeira-da-janela-pr15/briefing.md",
      "https://www.zigzagonearth.com/secret-places-madeira-hidden-gems/",
      "https://nominatim.openstreetmap.org/ (OpenStreetMap place point, checked 2026-11-28)"
    ],
    "status": "draft"
  },
  {
    "id": "seixal",
    "name": "Seixal",
    "municipality": "Porto Moniz",
    "island": "Madeira",
    "lat": 32.8257,
    "lon": -17.10664,
    "coords": "source",
    "photo": "img/vilas/02_seixal.jpg",
    "population": {
      "value": 650,
      "year": null,
      "note": "around 600-700 (Portugal Visitor)"
    },
    "calm": 2,
    "type": "coast",
    "pack": "janela",
    "instead": {
      "en": "Porto Moniz natural pools",
      "pt": "Piscinas naturais do Porto Moniz"
    },
    "summary": {
      "en": "North-coast village between São Vicente and Porto Moniz with one of Madeira's few natural black-sand beaches and lava pools.",
      "pt": "Freguesia da costa norte entre São Vicente e Porto Moniz, com uma das poucas praias de areia preta natural da Madeira e piscinas de lava."
    },
    "highlights": [
      {
        "en": "Praia do Porto do Seixal, black sand under green cliffs",
        "pt": "Praia do Porto do Seixal, areia preta sob falésias verdes"
      },
      {
        "en": "Poças das Lesmas lava pools, with a lava arch",
        "pt": "Poças das Lesmas, piscinas de lava com um arco"
      },
      {
        "en": "Gateway to laurel forest walks",
        "pt": "Porta de entrada para percursos na Laurissilva"
      }
    ],
    "taste": {
      "en": "North-coast wine from small family vineyards",
      "pt": "Vinho da costa norte de pequenas vinhas familiares"
    },
    "quietTip": {
      "en": "Busy on summer afternoons and with tours: come at sunrise or out of season.",
      "pt": "Cheio nas tardes de verão e com excursões: venha ao nascer do sol ou fora da época alta."
    },
    "access": {
      "en": "Car or bus from Funchal via São Vicente; parking fills early in summer.",
      "pt": "Carro ou autocarro do Funchal por São Vicente; o estacionamento enche cedo no verão."
    },
    "care": {
      "en": "Check sea conditions before swimming at the beach or the pools.",
      "pt": "Verifique o estado do mar antes de nadar na praia ou nas piscinas."
    },
    "sources": [
      "https://www.portugalvisitor.com/madeira/seixal-guide",
      "https://www.visitmadeira.com/en/where-to-go/madeira/north-coast/porto-moniz/seixal-beach",
      "https://www.e-konomista.pt/praia-do-seixal/",
      "https://nominatim.openstreetmap.org/ (OpenStreetMap place point, checked 2026-11-28)"
    ],
    "status": "draft"
  },
  {
    "id": "achadas-da-cruz",
    "name": "Achadas da Cruz",
    "municipality": "Porto Moniz",
    "island": "Madeira",
    "lat": 32.84094,
    "lon": -17.20844,
    "coords": "source",
    "photo": "img/vilas/03_achadas-da-cruz.jpg",
    "population": null,
    "calm": 3,
    "type": "cliff",
    "pack": null,
    "instead": {
      "en": "Cabo Girão skywalk",
      "pt": "Skywalk do Cabo Girão"
    },
    "summary": {
      "en": "Clifftop village in the far north-west whose cable car drops down the steep slope to Fajã da Quebrada Nova, a quiet farming strip by the sea.",
      "pt": "Freguesia no alto da falésia, no extremo noroeste, cujo teleférico desce a encosta até à Fajã da Quebrada Nova, uma faixa agrícola tranquila junto ao mar."
    },
    "highlights": [
      {
        "en": "Cable car to Fajã da Quebrada Nova, a moving viewpoint",
        "pt": "Teleférico até à Fajã da Quebrada Nova, um miradouro em movimento"
      },
      {
        "en": "Achadas da Cruz viewpoint over the calhau",
        "pt": "Miradouro das Achadas da Cruz sobre o calhau"
      },
      {
        "en": "Small fields and huts on the fajã",
        "pt": "Pequenos campos e palheiros na fajã"
      }
    ],
    "taste": {
      "en": "Café-restaurant at the top station",
      "pt": "Bar-restaurante junto à estação de cima"
    },
    "quietTip": {
      "en": "Weekday mornings; check the cable car is running before you go.",
      "pt": "Manhãs de semana; confirme que o teleférico está a funcionar antes de ir."
    },
    "access": {
      "en": "Car, about 1h15 from Funchal; follow the 'Teleférico' signs.",
      "pt": "Carro, cerca de 1h15 do Funchal; siga as placas 'Teleférico'."
    },
    "care": {
      "en": "Protected area (ZEC Achadas da Cruz). The walking path down is very steep.",
      "pt": "Área protegida (ZEC Achadas da Cruz). A vereda a pé é muito íngreme."
    },
    "sources": [
      "https://www.visitmadeira.com/en/where-to-go/madeira/north-coast/porto-moniz/teleferico-das-achadas-da-cruz/",
      "https://www.portomoniz.pt/en/visit/points-interest/cable-car",
      "https://www.komoot.com/highlight/210227",
      "https://nominatim.openstreetmap.org/ (OpenStreetMap place point, checked 2026-11-28)"
    ],
    "status": "draft"
  },
  {
    "id": "ponta-do-pargo",
    "name": "Ponta do Pargo",
    "municipality": "Calheta",
    "island": "Madeira",
    "lat": 32.81302,
    "lon": -17.248,
    "coords": "source",
    "photo": "img/vilas/04_ponta-do-pargo.jpg",
    "population": {
      "value": 909,
      "year": 2011,
      "note": "Census 2011"
    },
    "calm": 3,
    "type": "farming",
    "pack": null,
    "instead": {
      "en": "Ponta de São Lourenço at sunset",
      "pt": "Ponta de São Lourenço ao pôr do sol"
    },
    "summary": {
      "en": "The westernmost parish of Madeira, thinly populated, with a 1922 lighthouse on a high cliff and wide sunset views.",
      "pt": "A freguesia mais ocidental da Madeira, pouco povoada, com um farol de 1922 numa arriba alta e um pôr do sol largo."
    },
    "highlights": [
      {
        "en": "Ponta do Pargo lighthouse (1922) and its small lighthouse museum",
        "pt": "Farol da Ponta do Pargo (1922) e o seu pequeno núcleo museológico"
      },
      {
        "en": "Sunset from the lighthouse viewpoint",
        "pt": "Pôr do sol no miradouro do farol"
      },
      {
        "en": "Garganta Funda waterfall viewpoint, north of the lighthouse",
        "pt": "Miradouro da Garganta Funda, a norte do farol"
      }
    ],
    "taste": {
      "en": "Village cafés; farming parish",
      "pt": "Cafés da freguesia; terra agrícola"
    },
    "quietTip": {
      "en": "The lighthouse is popular at sunset; the village and the cliff paths stay quiet.",
      "pt": "O farol tem gente ao pôr do sol; a freguesia e as veredas da falésia continuam calmas."
    },
    "access": {
      "en": "Car, west of Calheta.",
      "pt": "Carro, a oeste da Calheta."
    },
    "care": {
      "en": "Cliff edges with no barriers away from the viewpoint.",
      "pt": "Bordas de falésia sem proteção fora do miradouro."
    },
    "sources": [
      "https://en.wikipedia.org/wiki/Ponta_do_Pargo",
      "https://visitmadeira.com/pt/onde-ir/madeira/costa-oeste/calheta/miradouro-do-farol-da-ponta-do-pargo/",
      "https://maps.adac.de/poi/ponta-do-pargo",
      "https://nominatim.openstreetmap.org/ (OpenStreetMap place point, checked 2026-11-28)"
    ],
    "status": "draft"
  },
  {
    "id": "paul-do-mar",
    "name": "Paul do Mar",
    "municipality": "Calheta",
    "island": "Madeira",
    "lat": 32.75477,
    "lon": -17.22724,
    "coords": "source",
    "photo": "img/vilas/05_paul-do-mar.jpg",
    "population": {
      "value": 871,
      "year": 2011,
      "note": "Census 2011"
    },
    "calm": 2,
    "type": "fishing",
    "pack": null,
    "instead": {
      "en": "Câmara de Lobos harbour",
      "pt": "Baía de Câmara de Lobos"
    },
    "summary": {
      "en": "A fishing village squeezed between the sea and the cliffs, once reached only by sea, now known to surfers.",
      "pt": "Uma vila piscatória entre o mar e a falésia, em tempos acessível só por mar, hoje conhecida dos surfistas."
    },
    "highlights": [
      {
        "en": "One of Madeira's important fishing centres; chimney of the old fish factory",
        "pt": "Um dos centros piscatórios importantes da Madeira; chaminé da antiga fábrica"
      },
      {
        "en": "Santo Amaro parish church",
        "pt": "Igreja de Santo Amaro"
      },
      {
        "en": "Coastal walk to Jardim do Mar",
        "pt": "Caminho costeiro até ao Jardim do Mar"
      }
    ],
    "taste": {
      "en": "Fresh fish of the day",
      "pt": "Peixe fresco do dia"
    },
    "quietTip": {
      "en": "Weekdays outside summer; surfers come in winter swells.",
      "pt": "Dias de semana fora do verão; os surfistas vêm com as ondulações de inverno."
    },
    "access": {
      "en": "Car, about 45 min from Funchal; road down from Fajã da Ovelha or along the coast from Jardim do Mar.",
      "pt": "Carro, cerca de 45 min do Funchal; estrada a descer da Fajã da Ovelha ou pela costa desde o Jardim do Mar."
    },
    "care": {
      "en": "Big waves on the sea wall in winter storms.",
      "pt": "Mar alto no paredão em temporais de inverno."
    },
    "sources": [
      "https://en.wikipedia.org/wiki/Paul_do_Mar",
      "https://visitmadeira.com/en/where-to-go/madeira/west-coast/calheta/paul-do-mar/",
      "https://nominatim.openstreetmap.org/ (OpenStreetMap place point, checked 2026-11-28)"
    ],
    "status": "draft"
  },
  {
    "id": "jardim-do-mar",
    "name": "Jardim do Mar",
    "municipality": "Calheta",
    "island": "Madeira",
    "lat": 32.73756,
    "lon": -17.21113,
    "coords": "source",
    "photo": "img/vilas/06_jardim-do-mar.jpg",
    "population": {
      "value": 215,
      "year": 2021,
      "note": "Census 2021"
    },
    "calm": 2,
    "type": "coast",
    "pack": null,
    "instead": {
      "en": "Calheta sand beach",
      "pt": "Praia de areia da Calheta"
    },
    "summary": {
      "en": "The smallest parish of Calheta, on a fajã under the cliffs: narrow lanes, gardens and one of Europe's best-known surf breaks.",
      "pt": "A freguesia mais pequena da Calheta, numa fajã sob as escarpas: veredas estreitas, quintais e uma das ondas de surf mais conhecidas da Europa."
    },
    "highlights": [
      {
        "en": "Lanes between houses and gardens",
        "pt": "Veredas entre casas e quintais"
      },
      {
        "en": "Jardim do Mar viewpoint at the village entrance",
        "pt": "Miradouro do Jardim do Mar à entrada da freguesia"
      },
      {
        "en": "PR 20 Vereda do Jardim do Mar, 1.9 km down from Prazeres",
        "pt": "PR 20 Vereda do Jardim do Mar, 1,9 km a descer desde os Prazeres"
      }
    ],
    "taste": {
      "en": "Seafront cafés",
      "pt": "Cafés à beira-mar"
    },
    "quietTip": {
      "en": "Busier in summer; quiet on winter weekdays apart from surfers.",
      "pt": "Mais gente no verão; calmo nos dias de semana de inverno, tirando os surfistas."
    },
    "access": {
      "en": "Car via Prazeres, or on foot down PR 20 (about 500 m drop).",
      "pt": "Carro pelos Prazeres, ou a pé pelo PR 20 (cerca de 500 m de desnível)."
    },
    "care": {
      "en": "Mostly older residents: keep noise down in the lanes.",
      "pt": "População sobretudo idosa: respeite o sossego nas veredas."
    },
    "sources": [
      "https://aldeiasportuguesas.pt/ilha-da-madeira/calheta/jardim-do-mar/",
      "https://visitmadeira.com/pt/onde-ir/madeira/costa-oeste/calheta/miradouro-do-jardim-do-mar/",
      "https://www.dnoticias.pt/2021/8/7/272130-obras-quebram-a-pacatez-que-cativa-residentes-e-moradores-do-jardim-do-mar/",
      "https://nominatim.openstreetmap.org/ (OpenStreetMap place point, checked 2026-11-28)"
    ],
    "status": "draft"
  },
  {
    "id": "faja-dos-padres",
    "name": "Fajã dos Padres",
    "municipality": "Câmara de Lobos (Quinta Grande)",
    "island": "Madeira",
    "lat": 32.65675,
    "lon": -17.02555,
    "coords": "source",
    "photo": "img/vilas/07_faja-dos-padres.jpg",
    "population": null,
    "calm": 2,
    "type": "fajã",
    "pack": null,
    "instead": {
      "en": "Cabo Girão skywalk",
      "pt": "Skywalk do Cabo Girão"
    },
    "summary": {
      "en": "A strip of orchards at the foot of the cliffs west of Cabo Girão, reached by a short cable car from Quinta Grande.",
      "pt": "Uma faixa de pomares no sopé da falésia, a oeste do Cabo Girão, a que se chega por um curto teleférico desde a Quinta Grande."
    },
    "highlights": [
      {
        "en": "Cable car down the cliff face",
        "pt": "Teleférico pela encosta da falésia"
      },
      {
        "en": "Walk through the fruit orchards",
        "pt": "Passeio pelos pomares"
      },
      {
        "en": "Pebble beach and sea swimming",
        "pt": "Calhau e banhos de mar"
      }
    ],
    "taste": {
      "en": "Restaurant on the fajã with its own produce",
      "pt": "Restaurante na fajã com produtos próprios"
    },
    "quietTip": {
      "en": "Arrive when it opens (10:00).",
      "pt": "Chegue à abertura (10h)."
    },
    "access": {
      "en": "Car via Quinta Grande (Estrada Padre António Dinis Henriques) or bus 255. Cable car daily, 10:00-19:00 in summer, 10:00-18:00 in winter.",
      "pt": "Carro pela Quinta Grande (Estrada Padre António Dinis Henriques) ou autocarro 255. Teleférico todos os dias, 10h-19h no verão, 10h-18h no inverno."
    },
    "care": {
      "en": "Private estate with a paid cable car: confirm prices before promising rewards.",
      "pt": "Propriedade privada com teleférico pago: confirme preços antes de prometer recompensas."
    },
    "sources": [
      "https://visitmadeira.com/pt/meios-de-transporte/teleferico-da-faja-dos-padres/",
      "https://comiviajeros.com/?p=85880",
      "https://nominatim.openstreetmap.org/ (OpenStreetMap place point, checked 2026-11-28)"
    ],
    "status": "draft"
  },
  {
    "id": "serra-de-agua",
    "name": "Serra de Água",
    "municipality": "Ribeira Brava",
    "island": "Madeira",
    "lat": 32.7271,
    "lon": -17.0259,
    "coords": "source",
    "photo": "img/vilas/08_serra-de-agua.jpg",
    "population": {
      "value": 1000,
      "year": null,
      "note": "about 1,000 (Lonely Planet)"
    },
    "calm": 3,
    "type": "mountain",
    "pack": "laurel",
    "instead": {
      "en": "Pico do Arieiro",
      "pt": "Pico do Arieiro"
    },
    "summary": {
      "en": "A mountain village in the central valley that cuts Madeira in two, ringed by high peaks and farm terraces, on the way to Encumeada.",
      "pt": "Uma freguesia de montanha no vale central que corta a Madeira ao meio, rodeada de picos altos e poios agrícolas, a caminho da Encumeada."
    },
    "highlights": [
      {
        "en": "Terraced valley under the central peaks",
        "pt": "Vale em socalcos sob os picos centrais"
      },
      {
        "en": "Close to Encumeada and PR 22 Chão dos Louros",
        "pt": "Perto da Encumeada e do PR 22 Chão dos Louros"
      },
      {
        "en": "Produce grown on the terraces",
        "pt": "Produtos cultivados nos poios"
      }
    ],
    "taste": {
      "en": "Mountain café at Encumeada (partner enc-cafe)",
      "pt": "Café de montanha na Encumeada (parceiro enc-cafe)"
    },
    "quietTip": {
      "en": "Any weekday; clouds often lift in the late morning.",
      "pt": "Qualquer dia de semana; as nuvens costumam levantar ao fim da manhã."
    },
    "access": {
      "en": "Car on the road from Ribeira Brava to São Vicente.",
      "pt": "Carro na estrada da Ribeira Brava para São Vicente."
    },
    "care": {
      "en": "Mountain weather changes fast; carry a layer.",
      "pt": "O tempo na serra muda depressa; leve um agasalho."
    },
    "sources": [
      "https://www.lonelyplanet.com/points-of-interest/serra-de-agua/1513648",
      "https://nominatim.openstreetmap.org/ (OpenStreetMap place point, checked 2026-11-28)"
    ],
    "status": "draft"
  },
  {
    "id": "ponta-delgada",
    "name": "Ponta Delgada",
    "municipality": "São Vicente",
    "island": "Madeira",
    "lat": 32.8282,
    "lon": -16.9874,
    "coords": "source",
    "photo": "img/vilas/09_ponta-delgada.jpg",
    "population": {
      "value": 1363,
      "year": 2011,
      "note": "Census 2011"
    },
    "calm": 3,
    "type": "coast",
    "pack": "laurel",
    "instead": {
      "en": "Porto Moniz pools",
      "pt": "Piscinas do Porto Moniz"
    },
    "summary": {
      "en": "A sleepy north-coast parish with an old fishing tradition, a sea-water pool complex and the church of Senhor Bom Jesus, home to one of Madeira's oldest pilgrimages.",
      "pt": "Uma freguesia pacata da costa norte, com tradição de pesca, um complexo balnear de água salgada e a igreja do Senhor Bom Jesus, palco de uma das romarias mais tradicionais da Madeira."
    },
    "highlights": [
      {
        "en": "Church of Senhor Bom Jesus (16th-century origins)",
        "pt": "Igreja do Senhor Bom Jesus (origem no século XVI)"
      },
      {
        "en": "Bathing complex: two salt-water pools and a sheltered beach",
        "pt": "Complexo balnear: duas piscinas de água salgada e uma praia abrigada"
      },
      {
        "en": "Caminho da Entrosa cliffside path",
        "pt": "Caminho da Entrosa, sobre a falésia"
      }
    ],
    "taste": {
      "en": "Village cafés and the bathing complex terrace",
      "pt": "Cafés da freguesia e a esplanada do complexo balnear"
    },
    "quietTip": {
      "en": "Quiet all year except the Senhor Bom Jesus festival (late August to early September).",
      "pt": "Calmo todo o ano, exceto na festa do Senhor Bom Jesus (fim de agosto, início de setembro)."
    },
    "access": {
      "en": "Car on the north coast road, 6 km east of São Vicente; bus line 6 (Rodoeste).",
      "pt": "Carro pela estrada da costa norte, 6 km a leste de São Vicente; linha 6 (Rodoeste)."
    },
    "care": {
      "en": "During the pilgrimage the village is full: avoid sending walkers then.",
      "pt": "Durante a romaria a freguesia enche: não envie caminhantes nessa altura."
    },
    "sources": [
      "https://wikipedia.com/wiki/Ponta_Delgada,_S%C3%A3o_Vicente",
      "https://www.visitmadeira.com/en-gb/explore/detalhe/ponta-delgada-bathing-complex",
      "https://madeira600.pt/en-gb/homepage-2/church-of-bom-jesus",
      "https://madeira.rtp.pt/?p=162873",
      "https://nominatim.openstreetmap.org/ (OpenStreetMap place point, checked 2026-11-28)"
    ],
    "status": "draft"
  },
  {
    "id": "boaventura",
    "name": "Boaventura",
    "municipality": "São Vicente",
    "island": "Madeira",
    "lat": 32.82,
    "lon": -16.9735,
    "coords": "source",
    "photo": "img/vilas/10_boaventura.jpg",
    "population": {
      "value": 1221,
      "year": 2011,
      "note": "Census 2011"
    },
    "calm": 3,
    "type": "valley",
    "pack": "laurel",
    "instead": {
      "en": "Santana thatched houses",
      "pt": "Casas de colmo de Santana"
    },
    "summary": {
      "en": "A small, quiet mountain parish on the north coast, set in green valleys cut by streams; a parish of its own since 1836.",
      "pt": "Uma pequena e pacata freguesia de montanha na costa norte, entre vales verdes rasgados por ribeiras; freguesia autónoma desde 1836."
    },
    "highlights": [
      {
        "en": "The deep valley of the Ribeira da Boaventura",
        "pt": "O vale profundo da Ribeira da Boaventura"
      },
      {
        "en": "The 'Entrosa', the old zigzag road to Arco de São Jorge",
        "pt": "A 'Entrosa', a antiga estrada em ziguezague para o Arco de São Jorge"
      },
      {
        "en": "Boaventura islets seen from the coast",
        "pt": "Os ilhéus da Boaventura vistos da costa"
      }
    ],
    "taste": {
      "en": "Village café; fruit and farm produce",
      "pt": "Café da freguesia; fruta e produtos da terra"
    },
    "quietTip": {
      "en": "Quiet all year.",
      "pt": "Calmo todo o ano."
    },
    "access": {
      "en": "Car, 9.5 km east of São Vicente on the regional road.",
      "pt": "Carro, 9,5 km a leste de São Vicente pela estrada regional."
    },
    "care": {
      "en": "Narrow roads; park only in marked places.",
      "pt": "Estradas estreitas; estacione só em locais marcados."
    },
    "sources": [
      "https://en.wikipedia.org/wiki/Boaventura,_S%C3%A3o_Vicente",
      "https://visitmadeira.com/fr/ou-aller/madere/cote-nord/sao-vicente/boaventura/",
      "https://abm.madeira.gov.pt/wp-content/uploads/2019/07/Desdobravel_S_Vicente_2019_Ing.pdf",
      "https://nominatim.openstreetmap.org/ (OpenStreetMap place point, checked 2026-11-28)"
    ],
    "status": "draft"
  },
  {
    "id": "arco-de-sao-jorge",
    "name": "Arco de São Jorge",
    "municipality": "Santana",
    "island": "Madeira",
    "lat": 32.8273,
    "lon": -16.9514,
    "coords": "source",
    "photo": "img/vilas/11_arco-de-sao-jorge.jpg",
    "population": null,
    "calm": 3,
    "type": "garden",
    "pack": null,
    "instead": {
      "en": "Monte Palace gardens",
      "pt": "Jardins do Monte Palace"
    },
    "summary": {
      "en": "A small parish between São Jorge and Boaventura, separated from São Jorge in 1676, known for its large rose garden.",
      "pt": "Uma pequena freguesia entre São Jorge e a Boaventura, separada de São Jorge em 1676, conhecida pelo seu grande roseiral."
    },
    "highlights": [
      {
        "en": "Roseiral da Quinta do Arco, open April to December",
        "pt": "Roseiral da Quinta do Arco, aberto de abril a dezembro"
      },
      {
        "en": "Beira da Quinta viewpoint over the north coast",
        "pt": "Miradouro da Beira da Quinta sobre a costa norte"
      }
    ],
    "taste": {
      "en": "Tea house at the rose garden",
      "pt": "Casa de chá no roseiral"
    },
    "quietTip": {
      "en": "Late spring for the roses, on a weekday.",
      "pt": "Fim da primavera para as rosas, num dia de semana."
    },
    "access": {
      "en": "Car on the north coast road between São Vicente and Santana.",
      "pt": "Carro pela estrada da costa norte entre São Vicente e Santana."
    },
    "care": {
      "en": "The rose garden is part of a hotel: check opening hours and entry fee.",
      "pt": "O roseiral faz parte de um hotel: confirme horário e entrada."
    },
    "sources": [
      "https://visitmadeira.com/pt/o-que-fazer/apaixonados-por-cultura/jardins/quinta-do-arco-em-sao-jorge/",
      "https://en.wikipedia.org/wiki/Quinta_do_Arco",
      "https://elucidariomadeirense.pt/en/articles/252",
      "https://nominatim.openstreetmap.org/ (OpenStreetMap place point, checked 2026-11-28)"
    ],
    "status": "draft"
  },
  {
    "id": "sao-jorge",
    "name": "São Jorge",
    "municipality": "Santana",
    "island": "Madeira",
    "lat": 32.8264,
    "lon": -16.9097,
    "coords": "source",
    "photo": "img/vilas/12_sao-jorge.jpg",
    "population": null,
    "calm": 3,
    "type": "heritage",
    "pack": null,
    "instead": {
      "en": "Santana thatched houses",
      "pt": "Casas de colmo de Santana"
    },
    "summary": {
      "en": "North-coast parish with the largest Baroque church in Madeira, a 1959 lighthouse and the island's only working water-powered sawmill.",
      "pt": "Freguesia da costa norte com a maior igreja barroca da Madeira, um farol de 1959 e a única serra de água em funcionamento na ilha."
    },
    "highlights": [
      {
        "en": "São Jorge parish church, Madeira's largest Baroque church",
        "pt": "Igreja Matriz de São Jorge, a maior igreja barroca da Madeira"
      },
      {
        "en": "Ponta de São Jorge lighthouse (1959)",
        "pt": "Farol da Ponta de São Jorge (1959)"
      },
      {
        "en": "Serragem da Achadinha, a working water sawmill",
        "pt": "Serragem da Achadinha, serra de água em funcionamento"
      },
      {
        "en": "Vigia viewpoint, once used to spot whales",
        "pt": "Miradouro da Vigia, antigo posto de observação de baleias"
      }
    ],
    "taste": {
      "en": "Village cafés",
      "pt": "Cafés da freguesia"
    },
    "quietTip": {
      "en": "Quiet all year; most visitors stop only in Santana.",
      "pt": "Calmo todo o ano; a maioria dos visitantes fica-se por Santana."
    },
    "access": {
      "en": "Car, a few minutes west of Santana.",
      "pt": "Carro, poucos minutos a oeste de Santana."
    },
    "care": {
      "en": "Church: respect mass times.",
      "pt": "Igreja: respeite os horários da missa."
    },
    "sources": [
      "https://www.visitmadeira.com/pt/onde-ir/madeira/costa-norte/santana/igreja-matriz-de-sao-jorge/",
      "https://visitmadeira.com/pt/onde-ir/madeira/pontos-de-interesse-em-santana/",
      "https://visitmadeira.com/en/where-to-go/madeira/north-coast/santana/vigia-viewpoint/",
      "https://nominatim.openstreetmap.org/ (OpenStreetMap place point, checked 2026-11-28)"
    ],
    "status": "draft"
  },
  {
    "id": "porto-da-cruz",
    "name": "Porto da Cruz",
    "municipality": "Machico",
    "island": "Madeira",
    "lat": 32.7725,
    "lon": -16.8286,
    "coords": "source",
    "photo": "img/vilas/13_porto-da-cruz.jpg",
    "population": null,
    "calm": 2,
    "type": "coast",
    "pack": "larano",
    "instead": {
      "en": "PR 8 Ponta de São Lourenço",
      "pt": "PR 8 Ponta de São Lourenço"
    },
    "summary": {
      "en": "North-east village where houses run down to the sea under green cliffs, at the end of the Larano path, with a working steam-powered cane mill.",
      "pt": "Freguesia do nordeste com casas a descer até ao mar sob falésias verdes, no fim da Vereda do Larano, com um engenho de cana a vapor ainda a trabalhar."
    },
    "highlights": [
      {
        "en": "Steam-powered sugar cane mill",
        "pt": "Engenho de cana-de-açúcar a vapor"
      },
      {
        "en": "End of the Vereda do Larano from Boca do Risco",
        "pt": "Fim da Vereda do Larano desde a Boca do Risco"
      },
      {
        "en": "Black-sand beach and big waves",
        "pt": "Praia de areia preta e ondas fortes"
      }
    ],
    "taste": {
      "en": "Cane juice and rum, with an alcohol-free option",
      "pt": "Sumo de cana e rum, com opção sem álcool"
    },
    "quietTip": {
      "en": "Weekdays outside the cane harvest (spring).",
      "pt": "Dias de semana fora da safra da cana (primavera)."
    },
    "access": {
      "en": "Car, about 30 min from Funchal.",
      "pt": "Carro, cerca de 30 min do Funchal."
    },
    "care": {
      "en": "Rockfalls on the cliff path to Boca do Risco; nobody drinks and drives.",
      "pt": "Derrocadas no caminho da falésia até à Boca do Risco; quem conduz não bebe."
    },
    "sources": [
      "trilhos/01-porto-da-cruz-larano/briefing.md",
      "https://www.islands.com/1884244/porto-da-cruz-hidden-village-portugal-madeira-island-black-sand-bold-wave-quiet-moment",
      "https://visitmadeira.com/en/blog/hannah-and-nick/5-charming-villages-in-madeira-you-can-t-miss/",
      "https://nominatim.openstreetmap.org/ (OpenStreetMap place point, checked 2026-11-28)"
    ],
    "status": "draft"
  },
  {
    "id": "camacha-porto-santo",
    "name": "Camacha (Porto Santo)",
    "municipality": "Porto Santo",
    "island": "Porto Santo",
    "lat": 33.087,
    "lon": -16.3422,
    "coords": "source",
    "photo": "img/vilas/14_camacha-porto-santo.jpg",
    "population": null,
    "calm": 3,
    "type": "farming",
    "pack": "ps",
    "instead": {
      "en": "Porto Santo beach in August",
      "pt": "Praia do Porto Santo em agosto"
    },
    "summary": {
      "en": "A working village in the north of Porto Santo, with old windmills, a village fountain, local wine and the small Cardina Museum.",
      "pt": "Uma aldeia de trabalho no norte do Porto Santo, com moinhos de vento antigos, um fontanário, vinho local e o pequeno Museu Cardina."
    },
    "highlights": [
      {
        "en": "Windmills used to grind barley, wheat and corn",
        "pt": "Moinhos de vento usados para moer cevada, trigo e milho"
      },
      {
        "en": "Fontanário da Camacha, a village meeting point",
        "pt": "Fontanário da Camacha, ponto de encontro da aldeia"
      },
      {
        "en": "Cardina Museum, a private collection",
        "pt": "Museu Cardina, uma coleção particular"
      }
    ],
    "taste": {
      "en": "Local wine and frango assado (grilled chicken)",
      "pt": "Vinho local e frango assado"
    },
    "quietTip": {
      "en": "Any time outside July and August.",
      "pt": "Qualquer altura fora de julho e agosto."
    },
    "access": {
      "en": "Car, bike or taxi from Vila Baleira.",
      "pt": "Carro, bicicleta ou táxi a partir de Vila Baleira."
    },
    "care": {
      "en": "Very little shade: carry water.",
      "pt": "Pouca sombra: leve água."
    },
    "sources": [
      "https://maps.adac.de/ort/camacha-madeira-1",
      "https://www.porto-santo.com/en/cardina-museum.html",
      "https://cm-portosanto.pt/?p=26667",
      "https://cm-portosanto.pt/wp-content/uploads/LOW_Guia_NaturalCultural_ING.pdf",
      "https://windmillworld.com/europe/portosanto.htm",
      "https://nominatim.openstreetmap.org/ (OpenStreetMap place point, checked 2026-11-28)"
    ],
    "status": "draft"
  }
];
