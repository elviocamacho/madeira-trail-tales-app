/* Madeira Trail Tales · trail stories.
   One entry per trail, keyed by the trail id used in data/trails.js ('pr-22', 'pr-15'...).
   Trails without an entry keep the plain stop-sticker album. Hand-edited file (data/trails.js
   is generated and must not be edited; this one is not generated).

   Every text a visitor reads is bilingual: { en: '...', pt: '...' } (pt = European Portuguese).
   Facts must come from a named source. Anything that is not confirmed is said so in the text
   (notice, status 'estimate', provisional) instead of being left out.

   HOW TO ADD YOUR TRAIL: copy this template into STORIES under your trail id and fill it in.

   'pr-00': {
     slug: 'my-story',                       // short id for the story itself
     status: 'playable',                     // 'playable' | 'draft' (draft: shown as "coming soon")
     title: { en, pt }, character: { en, pt }, area: { en, pt },
     summary: { en, pt },                    // two or three lines for cards and the trail header
     intro: { en, pt },                      // optional: longer story text
     connection: { en, pt },                 // optional: how the story connects to the place (with sources)
     whyAlternative: { en, pt },             // why this is a quieter alternative
     durationText: { en, pt }, routeNote: { en, pt },
     pointsNote: { en, pt },                 // how reliable the chapter coordinates are
     evidence: { en, pt },                   // optional: what is documented and what is creative
     facts: [{ value: { en, pt }, label: { en, pt } }],
     safety: [{ en, pt }],
     sources: [{ label: { en, pt }, url: 'https://...' | null }],
     chapters: [{
       id: 'pr-00-h1',                       // sticker id: never change it once published (albums store it)
       n: 1,
       title, place, story: { en, pt },
       quote: { en, pt },                    // optional: line shown when the chapter opens
       source: { en, pt },                   // short citation for this chapter's facts
       notice: { en, pt },                   // optional: warning or caveat (closures, provisional spots...)
       artifact: { name: { en, pt }, text: { en, pt } },   // optional: object that sums up the chapter
       filter: { id: 'my-filter', en, pt },  // description for the 2D/3D team; not rendered by the app
       unlock: { type: 'gps', radiusM: 150,  // one or more points; the nearest one counts
                 points: [{ lat, lon, label: { en, pt }, status: 'confirmed' | 'estimate' }] },
            // or { type: 'qr', demoCode: 'MTT-...-DEMO', where: { lat, lon, label, status } }
       tier: 'hidden',                       // quietness rating used for points: busy | quiet | hidden | secret
       km: 1.2,                              // position along the trail, or null when off the trail
       offTrail: false,                      // true for chapters in a village or town off the trail
       image: { src: 'img/x.jpg', concept: true, alt: { en, pt } }   // optional
     }]
   }

   Tier note: like the existing PR 15 chapters, story chapters are rated 'hidden' for now
   (provisional, same rule as the rest of the app). */

window.STORIES = {
  /* ------------------------------------------------------------------
     PR 22 · Laurel & Lava — The Forest Guardian
     Ported from the teammate's prototype (prototypes/laurel-lava/js/experiences/laurel-lava.js).
     Source for all content: the mentor's "Chão dos Louros — Trail Briefing" and the
     Laurel & Lava page; chapter citations as given in the prototype.
     Coordinates: only the São Vicente caves are confirmed (Wikipedia). Every other point is a
     planning ESTIMATE from the briefing, not for navigation. Statuses and radii are copied
     unchanged from the prototype. Chapters 4 and 5 are in São Vicente, off the trail.
     ------------------------------------------------------------------ */
  'pr-22': {
    slug: 'laurel-lava',
    status: 'playable',
    title: { en: 'Laurel & Lava', pt: 'Louro & Lava' },
    character: { en: 'The Forest Guardian', pt: 'O Guardião da Floresta' },
    area: { en: 'São Vicente, north coast', pt: 'São Vicente, costa norte' },
    summary: {
      en: 'Walk the laurel forest of Chão dos Louros, follow the valley down to São Vicente’s lava and its chapel on a basalt rock, and finish with espetada grilled on a laurel stick.',
      pt: 'Percorra a floresta de louros do Chão dos Louros, siga o vale até à lava de São Vicente e à sua capela sobre uma rocha de basalto, e termine com uma espetada grelhada em pau de louro.'
    },
    whyAlternative: {
      en: 'An easy, family-friendly alternative to crowded Laurissilva icons such as Fanal or Queimadas. The park is quiet on weekdays and busy with local families at weekends, so timing is the main tool.',
      pt: 'Uma alternativa fácil e boa para famílias aos ícones da Laurissilva mais concorridos, como o Fanal ou as Queimadas. O parque é tranquilo durante a semana e cheio de famílias locais ao fim de semana, por isso escolher o dia é a principal ferramenta.'
    },
    durationText: {
      en: 'Half day: 45 min loop on foot, then a short drive down the ER 228 to São Vicente',
      pt: 'Meio dia: 45 min a pé no percurso circular e depois uma curta viagem de carro pela ER 228 até São Vicente'
    },
    routeNote: {
      en: 'Point sequence, not a track. Replace with the official IFCN GPX.',
      pt: 'Sequência de pontos, não é um traçado. Substituir pelo GPX oficial do IFCN.'
    },
    pointsNote: {
      en: 'The first three points are provisional positions on the OpenStreetMap trail line, not verified stopping places. Only the São Vicente caves position is confirmed; the other village points are estimates.',
      pt: 'Os três primeiros pontos são posições provisórias no traçado do OpenStreetMap, não locais de paragem verificados. Só a posição das Grutas de São Vicente está confirmada; os outros pontos na vila são estimativas.'
    },
    facts: [
      { value: { en: 'Route', pt: 'Percurso' }, label: { en: '1.9 km circular route through the forest park', pt: 'Percurso circular de 1,9 km pelo parque florestal' } },
      { value: { en: 'Duration', pt: 'Duração' }, label: { en: 'About 45 minutes on foot', pt: 'Cerca de 45 minutos a pé' } },
      { value: { en: 'Difficulty', pt: 'Dificuldade' }, label: { en: 'Easy, according to Visit Madeira', pt: 'Fácil, segundo o Visit Madeira' } },
      { value: { en: 'Altitude', pt: 'Altitude' }, label: { en: '830–890 m above sea level', pt: '830–890 m acima do nível do mar' } },
      { value: { en: 'Accessibility', pt: 'Acessibilidade' }, label: { en: 'Not wheelchair accessible: forest track with short steep sections, which can become muddy.', pt: 'Não acessível a cadeiras de rodas: caminho florestal com troços íngremes curtos, que pode ficar lamacento.' } }
    ],
    safety: [
      { en: 'Protected forest (Natura 2000, UNESCO Laurissilva): never pick or cut laurel, never disturb wildlife.',
        pt: 'Floresta protegida (Natura 2000, Laurissilva da UNESCO): nunca apanhe nem corte louro e nunca perturbe os animais.' },
      { en: 'Fog and wet ground make roots and mud slippery on the loop.',
        pt: 'O nevoeiro e o chão molhado tornam as raízes e a lama escorregadias no percurso.' },
      { en: 'Check the São Vicente caves opening status before you go. Chapter 4 also unlocks at the chapel.',
        pt: 'Confirme o estado de abertura das Grutas de São Vicente antes de ir. O capítulo 4 também se desbloqueia na capela.' },
      { en: 'Check current trail access and payment requirements with IFCN before visiting.',
        pt: 'Confirme as condições de acesso e pagamento do percurso junto do IFCN antes da visita.' }
    ],
    sources: [
      { label: { en: 'Chão dos Louros — Trail Briefing (mentor’s briefing; source for all Laurel & Lava content)', pt: 'Chão dos Louros — Trail Briefing (briefing do mentor; fonte de todo o conteúdo de Louro & Lava)' }, url: null },
      { label: { en: 'Elucidário Madeirense — Loureiro, Lauraceae and Capela entries', pt: 'Elucidário Madeirense — entradas Loureiro, Lauraceae e Capela' }, url: null },
      { label: { en: 'Visit Madeira — PR 22 and São Vicente caves', pt: 'Visit Madeira — PR 22 e Grutas de São Vicente' }, url: null },
      { label: { en: 'Wikipedia — São Vicente caves (position of the caves)', pt: 'Wikipédia — Grutas de São Vicente (posição das grutas)' }, url: null },
      { label: { en: 'idealista and Sábado — espetada', pt: 'idealista e Sábado — espetada' }, url: null }
    ],
    chapters: [
      {
        id: 'pr-22-h1', n: 1,
        image: { src: 'img/chaos do lorus/The Plateau of Laures.jpeg' },
        title: { en: 'The Plateau of Laurels', pt: 'O Planalto dos Louros' },
        place: { en: 'Chão dos Louros forest park — start of PR 22', pt: 'Parque florestal do Chão dos Louros — início do PR 22' },
        story: {
          en: 'Laurel berries were once boiled and pressed in cloth bags; the oil was skimmed off and burned to light rural homes. A decree of 14 September 1651 gave the Count of Vimioso, lord of Machico, the sole right to sell and export laurel berries.',
          pt: 'Antigamente, as bagas de louro eram cozidas e espremidas em sacos de pano; o óleo era retirado da superfície e queimado para iluminar as casas rurais. Um decreto de 14 de setembro de 1651 deu ao Conde de Vimioso, senhor de Machico, o direito exclusivo de vender e exportar bagas de louro.'
        },
        source: { en: 'Elucidário Madeirense — Loureiro', pt: 'Elucidário Madeirense — Loureiro' },
        artifact: {
          name: { en: 'Laurel-oil lamp', pt: 'Lamparina de óleo de louro' },
          text: { en: 'Laurel berries were boiled and pressed in cloth bags; the oil lit rural homes.', pt: 'As bagas de louro eram cozidas e espremidas em sacos de pano; o óleo iluminava as casas rurais.' }
        },
        filter: {
          id: 'laurel-lamp',
          en: 'Laurel lamp: warm lamplight tint and vignette, a laurel crown with berries that the visitor drags onto their head and resizes, and a clay oil lamp with a flickering flame.',
          pt: 'Lamparina de louro: tom quente de lamparina com vinheta, uma coroa de louro com bagas que o visitante arrasta para a cabeça e redimensiona, e uma lamparina de barro com chama a tremeluzir.'
        },
        unlock: {
          type: 'gps', radiusM: 150,
          points: [{ lat: 32.76032, lon: -17.01742, label: { en: 'Park entrance (PR 22 start)', pt: 'Entrada do parque (início do PR 22)' }, status: 'estimate' }]
        },
        tier: 'hidden', km: null, offTrail: false
      },
      {
        id: 'pr-22-h2', n: 2,
        image: { src: 'img/chaos do lorus/Madeira Mahogany.jpeg' },
        title: { en: 'Madeira Mahogany', pt: 'Mogno da Madeira' },
        place: { en: 'The laurel loop, inner forest', pt: 'O percurso dos louros, interior da floresta' },
        story: {
          en: 'Til, vinhático and laurel grow side by side. Vinhático, a laurel-family tree, was exported to England in the 18th century as “Madeira mahogany”. Til heartwood turns black after about 40 years, and old grain chests were made of til.',
          pt: 'O til, o vinhático e o louro crescem lado a lado. O vinhático, uma árvore da família do louro, foi exportado para Inglaterra no século XVIII como «mogno da Madeira». O cerne do til fica negro ao fim de cerca de 40 anos, e as antigas arcas de cereais eram feitas de til.'
        },
        source: { en: 'Elucidário Madeirense — Lauraceae', pt: 'Elucidário Madeirense — Lauraceae' },
        artifact: {
          name: { en: 'Vinhático plank', pt: 'Tábua de vinhático' },
          text: { en: 'Exported to England in the 18th century as “Madeira mahogany”.', pt: 'Exportado para Inglaterra no século XVIII como «mogno da Madeira».' }
        },
        filter: {
          id: 'wood-grain',
          en: 'Wood grain: a wood-grain frame in til, vinhático or laurel (the visitor picks the tree in view) with a name plaque and one fact: til heartwood turns black after about 40 years; vinhático was exported as “Madeira mahogany”; laurel berries once lit rural homes.',
          pt: 'Veio da madeira: moldura com veio de til, vinhático ou louro (o visitante escolhe a árvore que tem à frente) com uma placa com o nome e um facto: o cerne do til fica negro ao fim de cerca de 40 anos; o vinhático foi exportado como «mogno da Madeira»; as bagas de louro iluminavam as casas rurais.'
        },
        unlock: {
          type: 'gps', radiusM: 150,
          points: [{ lat: 32.75864, lon: -17.01549, label: { en: 'Laurel loop', pt: 'Percurso dos louros' }, status: 'estimate' }]
        },
        tier: 'hidden', km: null, offTrail: false
      },
      {
        id: 'pr-22-h3', n: 3,
        image: { src: 'img/chaos do lorus/Where the Pilgrims Rest.jpeg' },
        title: { en: 'Where the Pilgrims Rest', pt: 'Onde os Romeiros Descansam' },
        place: { en: 'Natural viewpoint over the São Vicente valley', pt: 'Miradouro natural sobre o vale de São Vicente' },
        story: {
          en: 'By tradition, pilgrims coming back from the Senhor Bom Jesus festival in Ponta Delgada gather here on the first Sunday of September.',
          pt: 'Por tradição, os romeiros que regressam da festa do Senhor Bom Jesus, na Ponta Delgada, juntam-se aqui no primeiro domingo de setembro.'
        },
        source: { en: 'Visit Madeira — PR 22', pt: 'Visit Madeira — PR 22' },
        artifact: {
          name: { en: 'Pilgrims’ path', pt: 'Caminho dos romeiros' },
          text: { en: 'Pilgrims back from Senhor Bom Jesus gather here on the first Sunday of September.', pt: 'Os romeiros que regressam do Senhor Bom Jesus juntam-se aqui no primeiro domingo de setembro.' }
        },
        filter: {
          id: 'valley',
          en: 'Valley line: a schematic outline of the valley in the lower part of the frame, so faces stay clear, with the sea and an animated dashed route from Chão dos Louros down to São Vicente and the Atlantic. Schematic, not a map.',
          pt: 'Linha do vale: contorno esquemático do vale na parte de baixo da imagem, para os rostos ficarem livres, com o mar e um percurso tracejado animado do Chão dos Louros até São Vicente e ao Atlântico. Esquemático, não é um mapa.'
        },
        unlock: {
          type: 'gps', radiusM: 150,
          points: [{ lat: 32.75776, lon: -17.01788, label: { en: 'Provisional point on the trail (viewpoint not verified)', pt: 'Ponto provisório no percurso (miradouro não verificado)' }, status: 'estimate' }]
        },
        tier: 'hidden', km: null, offTrail: false
      },
      {
        id: 'pr-22-h4', n: 4,
        image: { src: 'img/chaos do lorus/890000Yerars of Lava.jpeg' },
        title: { en: '890,000 Years of Lava', pt: '890 000 Anos de Lava' },
        place: { en: 'São Vicente: caves and the chapel on the rock', pt: 'São Vicente: grutas e a capela sobre a rocha' },
        story: {
          en: 'The caves are lava tubes from an eruption in Paul da Serra; locals revealed them in 1885 and they opened to the public in 1996. Nearby, in 1692, the people built a chapel to São Vicente on a solitary basalt block at the river mouth.',
          pt: 'As grutas são tubos de lava de uma erupção no Paul da Serra; os habitantes deram-nas a conhecer em 1885 e abriram ao público em 1996. Ali perto, em 1692, o povo construiu uma capela a São Vicente num bloco solitário de basalto na foz da ribeira.'
        },
        source: { en: 'Visit Madeira, Wikipedia, Elucidário — Capela', pt: 'Visit Madeira, Wikipédia, Elucidário — Capela' },
        notice: {
          en: 'Check the caves opening status before visiting. This chapter also unlocks at the chapel.',
          pt: 'Confirme o estado de abertura das grutas antes da visita. Este capítulo também se desbloqueia na capela.'
        },
        artifact: {
          name: { en: 'Basalt block, 1692', pt: 'Bloco de basalto, 1692' },
          text: { en: 'The chapel to São Vicente was built on a single basalt block at the river mouth.', pt: 'A capela de São Vicente foi construída sobre um único bloco de basalto na foz da ribeira.' }
        },
        filter: {
          id: 'lava-glow',
          en: 'Lava glow: lava light rising behind the visitor, with an orange tint, glowing pools of light, embers floating upwards and a cracked basalt crust along the bottom edge.',
          pt: 'Brilho de lava: luz de lava a subir atrás do visitante, com um tom alaranjado, focos de luz incandescente, brasas a subir e uma crosta de basalto rachada no fundo da imagem.'
        },
        unlock: {
          type: 'gps', radiusM: 120,
          points: [
            { lat: 32.797722, lon: -17.042556, label: { en: 'Grutas de São Vicente (lava tubes)', pt: 'Grutas de São Vicente (tubos de lava)' }, status: 'confirmed' },
            { lat: 32.8037, lon: -17.0436, label: { en: 'Capela de São Vicente (chapel on the rock)', pt: 'Capela de São Vicente (capela sobre a rocha)' }, status: 'estimate' }
          ]
        },
        tier: 'hidden', km: null, offTrail: true
      },
      {
        id: 'pr-22-h5', n: 5,
        image: { src: 'img/chaos do lorus/The laurel table.jpeg' },
        title: { en: 'The Laurel Table', pt: 'A Mesa do Louro' },
        place: { en: 'São Vicente village', pt: 'Vila de São Vicente' },
        story: {
          en: 'Beef cubes with garlic, coarse salt and bay leaves, skewered on laurel sticks and grilled over embers. Beef was expensive, so espetada was mostly a feast-day dish, served with fried maize and bolo do caco with garlic butter. Many places now use metal skewers.',
          pt: 'Cubos de carne de vaca com alho, sal grosso e louro, espetados em paus de louro e grelhados nas brasas. A carne de vaca era cara, por isso a espetada era sobretudo um prato de dias de festa, servido com milho frito e bolo do caco com manteiga de alho. Hoje, muitos sítios usam espetos de metal.'
        },
        source: { en: 'idealista, Sábado, Visit Madeira', pt: 'idealista, Sábado, Visit Madeira' },
        artifact: {
          name: { en: 'Laurel skewer', pt: 'Espeto de louro' },
          text: { en: 'Espetada em pau de louro: beef, garlic, coarse salt and bay, grilled over embers.', pt: 'Espetada em pau de louro: carne de vaca, alho, sal grosso e louro, grelhada nas brasas.' }
        },
        filter: {
          id: 'ember-skewer',
          en: 'Laurel skewer: warm ember light with sparks rising and an espetada on a laurel stick (beef cubes and bay leaves) across the lower third of the frame.',
          pt: 'Espeto de louro: luz quente de brasas com faúlhas a subir e uma espetada em pau de louro (cubos de carne e folhas de louro) no terço inferior da imagem.'
        },
        unlock: {
          type: 'gps', radiusM: 150,
          points: [{ lat: 32.8030, lon: -17.0430, label: { en: 'São Vicente village', pt: 'Vila de São Vicente' }, status: 'estimate' }]
        },
        tier: 'hidden', km: null, offTrail: true
      }
    ]
  },

  /* ------------------------------------------------------------------
     PR 15 · Between Witches and Toasts
     Source: team document "PR 15 Story and Filter Experience" (PR15_Story_and_Filters.md)
     and the three sources it cites. The tavern partner is NOT confirmed and is never named.
     Chapter ids pr-15-h1 / pr-15-h2 are the ids already used by the app: keep them, saved
     albums refer to them.
     ------------------------------------------------------------------ */
  'pr-15': {
    slug: 'witches-toasts',
    status: 'playable',
    title: { en: 'Between Witches and Toasts', pt: 'Entre Bruxas e Brindes' },
    character: { en: 'Witches, a werewolf and Bacchus', pt: 'Bruxas, um lobisomem e Baco' },
    area: { en: 'Ribeira da Janela, north-west coast', pt: 'Ribeira da Janela, costa noroeste' },
    summary: {
      en: 'A walk through local folklore that ends with a welcome at a village tasca. Two camera filters connect the walk with a visit to a participating local business.',
      pt: 'Um passeio pelo folclore local que termina com um acolhimento numa tasca da terra. Dois filtros de câmara ligam a caminhada a uma visita a um negócio local participante.'
    },
    intro: {
      en: 'Some paths carry more than footsteps. Alongside the work of carrying wood and wine, communities passed on stories about what might be waiting at a crossroads after midnight. This experience invites visitors into that imaginative world, then back to the warmth of a shared table.',
      pt: 'Há caminhos que guardam mais do que passos. A par do trabalho de carregar lenha e vinho, as comunidades transmitiam histórias sobre o que poderia esperar numa encruzilhada depois da meia-noite. Esta experiência convida os visitantes a entrar nesse mundo imaginário e depois a regressar ao calor de uma mesa partilhada.'
    },
    connection: {
      en: 'The official PR 15 description records the trail’s use for reaching forest resources and for carrying wine barrels on people’s backs towards southern communities. A first-person account of childhood beliefs heard in Ribeira da Janela recalls witches and werewolves gathering at crossroads after midnight. These are the historical and folkloric starting points of the story.',
      pt: 'A descrição oficial do PR 15 regista o uso da vereda para aceder aos recursos da floresta e para transportar barris de vinho às costas em direção às localidades do sul. Um relato na primeira pessoa sobre crenças ouvidas na infância em Ribeira da Janela recorda bruxas e lobisomens que se juntavam nas encruzilhadas depois da meia-noite. São estes os pontos de partida históricos e folclóricos da história.'
    },
    /* First sentence: PR 15 is not one of the app's crowded icon trails (icon: false in
       data/trails.js). Second sentence: from the document ("a tangible reason to stop,
       order and spend time locally"). */
    whyAlternative: {
      en: 'PR 15 is not one of the crowded icon trails. The story ends in the village, so walkers have a reason to stop, order and spend time locally.',
      pt: 'O PR 15 não é um dos percursos-ícone mais concorridos. A história termina na localidade, o que dá a quem caminha um motivo para parar, consumir e passar tempo na terra.'
    },
    durationText: {
      en: 'A daylight walk (2.7 km one way on the OpenStreetMap line) that ends at a tasca in the village',
      pt: 'Uma caminhada de dia (2,7 km só de ida, segundo o traçado do OpenStreetMap) que termina numa tasca da localidade'
    },
    routeNote: {
      en: 'The official trail ends in Casais de Cima, not at the coast: the onward connection to the tasca still has to be checked.',
      pt: 'O percurso oficial termina nos Casais de Cima, não na costa: falta verificar a ligação até à tasca.'
    },
    pointsNote: {
      en: 'The Witches’ Crossroads point is provisional: a safe stopping point still has to be chosen on the ground. The Bacchus chapter has no GPS point: it opens with the tasca’s QR code.',
      pt: 'O ponto da Encruzilhada das Bruxas é provisório: falta escolher no terreno um ponto de paragem seguro. O capítulo de Baco não tem ponto GPS: abre com o código QR da tasca.'
    },
    evidence: {
      en: 'The trail’s working history and the recorded local beliefs inform the story. The supernatural encounter, its exact placement, the Bacchus transformation and the promotional copy are creative proposals. Both images are generated concept illustrations, not photographs of implemented filters or of partner premises.',
      pt: 'A história de trabalho da vereda e as crenças locais registadas inspiram a história. O encontro sobrenatural, o local exato, a transformação em Baco e os textos promocionais são propostas criativas. As duas imagens são ilustrações conceptuais geradas, não fotografias de filtros implementados nem de instalações de parceiros.'
    },
    facts: [
      { value: { en: '2.7 km', pt: '2,7 km' }, label: { en: 'one way (OpenStreetMap)', pt: 'só de ida (OpenStreetMap)' } },
      { value: { en: '2', pt: '2' }, label: { en: 'story chapters', pt: 'capítulos da história' } },
      { value: { en: 'Daylight', pt: 'De dia' }, label: { en: 'experience', pt: 'experiência' } }
    ],
    safety: [
      { en: 'The walk is designed for daylight. The midnight setting is only a visual effect: never walk the trail after dark.',
        pt: 'A caminhada foi pensada para o dia. A meia-noite é só um efeito visual: nunca faça a vereda depois de escurecer.' },
      { en: 'Check the official trail conditions and access requirements before each visit, and never continue onto a closed trail.',
        pt: 'Confirme o estado oficial da vereda e as condições de acesso antes de cada visita e nunca continue por um percurso fechado.' },
      { en: 'Stop in a safe place before opening the camera.',
        pt: 'Pare num sítio seguro antes de abrir a câmara.' },
      { en: 'Wine and an agreed alcohol-free option unlock the same filter: adults choosing wine, people who do not drink alcohol and younger visitors all get the same experience.',
        pt: 'O vinho e uma opção sem álcool combinada desbloqueiam o mesmo filtro: adultos que escolhem vinho, quem não bebe álcool e os visitantes mais novos têm todos a mesma experiência.' }
    ],
    sources: [
      { label: { en: 'Visit Madeira — PR 15 official route description', pt: 'Visit Madeira — descrição oficial do percurso PR 15' },
        url: 'https://visitmadeira.com/pt/o-que-fazer/exploradores-da-natureza/atividades/caminhadas/pr-15-vereda-da-ribeira-da-janela/' },
      { label: { en: 'Madeira4ever — childhood memories of beliefs heard in Ribeira da Janela (4 November 2009)', pt: 'Madeira4ever — memórias de infância de crenças ouvidas em Ribeira da Janela (4 de novembro de 2009)' },
        url: 'https://madeira4evernews.blogspot.com/2009/11/memorias-lendas-e-superticoes-ditos.html' },
      { label: { en: 'Porto Moniz Municipality — PR 15 route description and finish', pt: 'Câmara Municipal do Porto Moniz — descrição do percurso PR 15 e do final' },
        url: 'https://www.portomoniz.pt/pt/visitantes/atividades-e-experiencias/levadas-e-veredas/veredas/pr-15-vereda-da-ribeira-da-janela' }
    ],
    chapters: [
      {
        id: 'pr-15-h1', n: 1,
        title: { en: 'The Witches’ Crossroads', pt: 'A Encruzilhada das Bruxas' },
        place: { en: 'A safe stopping point on PR 15, still to be chosen on the ground', pt: 'Um ponto de paragem seguro no PR 15, ainda por escolher no terreno' },
        quote: {
          en: '“In Ribeira da Janela, people told of crossroads where witches and werewolves gathered after midnight. Look behind you. Who has joined your walk?”',
          pt: '«Em Ribeira da Janela, contava-se que as bruxas e os lobisomens se juntavam nas encruzilhadas depois da meia-noite. Olhe para trás. Quem se juntou à sua caminhada?»'
        },
        story: {
          en: 'In Ribeira da Janela, people once told of crossroads where witches and werewolves gathered after midnight. At this stop the camera brings that belief to life in daylight: mist gathers, a witch appears between the trees and an unexpected shadow follows the walker.',
          pt: 'Em Ribeira da Janela contava-se que as bruxas e os lobisomens se juntavam nas encruzilhadas depois da meia-noite. Nesta paragem, a câmara dá vida a essa crença em pleno dia: a névoa adensa-se, uma bruxa aparece entre as árvores e uma sombra inesperada segue quem caminha.'
        },
        source: {
          en: 'Madeira4ever — childhood memories of beliefs heard in Ribeira da Janela (2009)',
          pt: 'Madeira4ever — memórias de infância de crenças ouvidas em Ribeira da Janela (2009)'
        },
        notice: {
          en: 'Provisional location: a safe stopping point still has to be chosen and assessed on the ground. A creative interpretation of beliefs recalled locally: it does not claim that this spot is a documented supernatural site.',
          pt: 'Localização provisória: falta escolher e avaliar no terreno um ponto de paragem seguro. É uma interpretação criativa de crenças recordadas localmente: não afirma que este local seja um sítio sobrenatural documentado.'
        },
        filter: {
          id: 'witches',
          en: 'Witches’ Crossroads: violet mist gathers on screen, a mischievous witch appears behind the visitor between the trees and a werewolf-shaped shadow follows on the path. The visitor stays recognisable and can take a photo or a short video. The midnight setting is a visual effect: daytime experience.',
          pt: 'Encruzilhada das Bruxas: uma névoa violeta adensa-se no ecrã, uma bruxa travessa aparece atrás do visitante entre as árvores e uma sombra em forma de lobisomem segue-o no caminho. O visitante continua reconhecível e pode tirar uma fotografia ou gravar um vídeo curto. A meia-noite é um efeito visual: a experiência é de dia.'
        },
        /* PROVISIONAL point: the vertex at 45 % of the longest OpenStreetMap line of PR 15
           (index 18 of 40), exactly what app.js computes today, i.e. about km 1.2.
           It is not a chosen or assessed safe stopping point. */
        unlock: {
          type: 'gps', radiusM: 150, provisional: true,
          points: [{ lat: 32.83729, lon: -17.15813, label: { en: 'Provisional point on the trail line', pt: 'Ponto provisório no traçado do percurso' }, status: 'estimate' }]
        },
        tier: 'hidden', km: 1.2, offTrail: false,
        image: {
          src: 'img/brujas.jpg', concept: true,
          alt: { en: 'Concept illustration: violet mist, a witch and a wolf-shaped shadow', pt: 'Ilustração conceptual: névoa violeta, uma bruxa e uma sombra em forma de lobo' }
        }
      },
      {
        id: 'pr-15-h2', n: 2,
        title: { en: 'The Toast of Bacchus', pt: 'O Brinde de Baco' },
        place: { en: 'A participating tasca in Ribeira da Janela (partner to be confirmed)', pt: 'Uma tasca participante em Ribeira da Janela (parceiro por confirmar)' },
        quote: {
          en: '“You have left the witches behind. Raise your glass and claim your crown. The final transformation is waiting at the table.”',
          pt: '«Deixou as bruxas para trás. Erga o copo e reclame a sua coroa. A transformação final está à sua espera à mesa.»'
        },
        story: {
          en: 'This trail was once used to carry wine barrels on people’s backs towards the south. At the end of the walk, a crown of vine leaves and grapes turns you into the god of wine, bringing the experience to a celebratory close. Bacchus is a creative character for this experience, not a figure from a Madeiran legend.',
          pt: 'Esta vereda foi usada para transportar barris de vinho às costas em direção ao sul. No fim da caminhada, uma coroa de folhas de videira e uvas faz de si o deus do vinho e fecha a experiência em festa. Baco é uma personagem criativa desta experiência, não uma figura de uma lenda da Madeira.'
        },
        source: {
          en: 'Visit Madeira — PR 15 official route description (wine barrels). Bacchus is a creative device.',
          pt: 'Visit Madeira — descrição oficial do percurso PR 15 (barris de vinho). Baco é um recurso criativo.'
        },
        notice: {
          en: 'Unlocked with a QR code that the participating tasca gives after the purchase of an agreed drink. Wine or an agreed alcohol-free option (such as grape must or juice, if available) unlock the same filter. No partner is confirmed yet, and no discount or free drink is assumed.',
          pt: 'Desbloqueia-se com um código QR que a tasca participante entrega após a compra de uma bebida combinada. O vinho ou uma opção sem álcool combinada (como mosto ou sumo de uva, se houver) desbloqueiam o mesmo filtro. Ainda não há nenhum parceiro confirmado e não se pressupõe desconto nem bebida grátis.'
        },
        filter: {
          id: 'bacchus',
          en: 'Toast of Bacchus: a crown of vine leaves and grapes on the visitor’s head, a golden drape (Bacchus costume) and animated vine details. Raising a glass could trigger the final animation.',
          pt: 'Brinde de Baco: uma coroa de folhas de videira e uvas na cabeça do visitante, um manto dourado (traje de Baco) e detalhes de videira animados. Erguer o copo poderia ativar a animação final.'
        },
        /* No GPS check: the QR code is the proof of visit. `where` is only for listing and
           distance sorting: the last stop of PR 15 in data/trails.js (km 2.4), not the tasca. */
        unlock: {
          type: 'qr', demoCode: 'MTT-PR15-BACCHUS-DEMO',
          where: { lat: 32.844163, lon: -17.155062, label: { en: 'End of PR 15 on the OpenStreetMap line (the tasca is still to be confirmed)', pt: 'Final do PR 15 no traçado do OpenStreetMap (a tasca ainda está por confirmar)' }, status: 'estimate' }
        },
        tier: 'hidden', km: 2.4, offTrail: false,
        image: {
          src: 'img/baco.jpg', concept: true,
          alt: { en: 'Concept illustration: a crown of vine leaves and grapes and a golden drape', pt: 'Ilustração conceptual: uma coroa de folhas de videira e uvas e um manto dourado' }
        }
      }
    ]
  },

  /* ------------------------------------------------------------------
     Vereda do Larano · From Cliff to Glass
     Content from the mentor's "Porto da Cruz (Larano)" trail briefing (Elucidário Madeirense
     and press sources listed below) plus the Lusa report on the borracheiros.
     Coordinates: only Boca do Risco is confirmed (Trailforks). The others are planning
     ESTIMATES, not for navigation. Chapters 3 and 4 are in Porto da Cruz, off the trail line
     that the app has (Boca do Risco → Larano). The filter interactions are creative.
     ------------------------------------------------------------------ */
  'larano': {
    slug: 'cliff-to-glass',
    status: 'playable',
    title: { en: 'From Cliff to Glass', pt: 'Da Falésia ao Copo' },
    character: { en: 'The wine carriers of Porto da Cruz', pt: 'Os borracheiros do Porto da Cruz' },
    area: { en: 'Machico to Porto da Cruz, north-east coast', pt: 'De Machico ao Porto da Cruz, costa nordeste' },
    summary: {
      en: 'Walk the cliff path from Boca do Risco to Larano in the footsteps of the men who carried wine in goatskins, then finish in Porto da Cruz at the steam mill with a glass of cane juice.',
      pt: 'Faça o caminho da falésia da Boca do Risco ao Larano nos passos dos homens que carregavam vinho em peles de cabra e termine no Porto da Cruz, no engenho a vapor, com um copo de sumo de cana.'
    },
    intro: {
      en: 'Before the roads, wine left Porto da Cruz on people’s backs. The path over Boca do Risco links the north coast to Machico, and the village at its end still runs a steam-powered cane mill. Four stickers follow that journey from the cliff to the glass.',
      pt: 'Antes das estradas, o vinho saía do Porto da Cruz às costas. O caminho pela Boca do Risco liga a costa norte a Machico, e a freguesia no seu final ainda tem um engenho de cana a vapor. Quatro cromos seguem essa viagem da falésia ao copo.'
    },
    connection: {
      en: 'A former borracheiro from Porto da Cruz told the Lusa news agency in 2022 how groups of ten to fifteen men left at night to carry wine in goatskins to Funchal, Machico and Caniçal. The Engenhos do Norte mill in Porto da Cruz has worked with steam since 1927. The Elucidário Madeirense records that the first explorers raised a cross in the cove that served as the port, which gave the parish its name.',
      pt: 'Um antigo borracheiro do Porto da Cruz contou à agência Lusa, em 2022, como grupos de dez a quinze homens saíam ainda de noite para levar vinho em borrachos até ao Funchal, a Machico e ao Caniçal. O engenho dos Engenhos do Norte, no Porto da Cruz, trabalha a vapor desde 1927. O Elucidário Madeirense regista que os primeiros exploradores ergueram uma cruz na enseada que servia de porto, o que deu nome à freguesia.'
    },
    whyAlternative: {
      en: 'The path looks over the same São Lourenço peninsula as the crowded PR 8, from a quieter side, and it ends in a village where walkers can stop and spend time.',
      pt: 'O caminho tem vista para a mesma península de São Lourenço do concorrido PR 8, de um lado mais calmo, e termina numa freguesia onde quem caminha pode parar e ficar.'
    },
    durationText: {
      en: 'About 11 km and 3h30 to 4h from Machico to Porto da Cruz (the app’s line covers the 4.6 km from Boca do Risco to Larano)',
      pt: 'Cerca de 11 km e 3h30 a 4h de Machico ao Porto da Cruz (o traçado da app cobre os 4,6 km da Boca do Risco ao Larano)'
    },
    routeNote: {
      en: 'This is not a classified PR trail. Machico council reported it restricted after rockfalls: check the current status before going, and never continue onto a closed section.',
      pt: 'Não é um percurso PR classificado. A Câmara de Machico deu-o como condicionado depois de derrocadas: confirme o estado atual antes de ir e nunca continue por um troço fechado.'
    },
    pointsNote: {
      en: 'Only the Boca do Risco point is confirmed. The Larano and mill points are estimates. The last chapter has no GPS point: it opens with the QR code of a participating business in Porto da Cruz.',
      pt: 'Só o ponto da Boca do Risco está confirmado. Os pontos do Larano e do engenho são estimativas. O último capítulo não tem ponto GPS: abre com o código QR de um negócio participante no Porto da Cruz.'
    },
    evidence: {
      en: 'The borracheiros, the 1927 steam mill and the origin of the name Porto da Cruz are documented in the sources. That the carriers used this exact path, the flying cap, the sip from the goatskin, the steam whistle and the cane-juice toast are creative proposals. “Mouth of risk” is only a literal translation of the place name, not a documented origin.',
      pt: 'Os borracheiros, o engenho a vapor de 1927 e a origem do nome Porto da Cruz estão documentados nas fontes. Que os borracheiros usassem exatamente este caminho, o boné que voa, o gole do borracho, o apito a vapor e o brinde de sumo de cana são propostas criativas. «Boca do risco» é lida aqui só à letra, não como origem documentada do nome.'
    },
    facts: [
      { value: { en: '4.6 km', pt: '4,6 km' }, label: { en: 'Boca do Risco to Larano (app line)', pt: 'da Boca do Risco ao Larano (traçado da app)' } },
      { value: { en: '4', pt: '4' }, label: { en: 'story chapters', pt: 'capítulos da história' } },
      { value: { en: '1927', pt: '1927' }, label: { en: 'steam mill at the finish', pt: 'engenho a vapor no final' } }
    ],
    safety: [
      { en: 'Exposed cliff path with sheer drops and no railings. Do not walk it in rain, strong wind or with vertigo, and never stop on the narrow sections.',
        pt: 'Caminho de falésia exposto, com precipícios e sem proteções. Não o faça com chuva, vento forte ou vertigens e nunca pare nos troços estreitos.' },
      { en: 'Open the camera only at a wide, safe spot, well away from the edge. The wind in the filter is an effect: hold on to your real hat.',
        pt: 'Abra a câmara só num sítio largo e seguro, bem longe da berma. O vento do filtro é um efeito: segure o seu chapéu verdadeiro.' },
      { en: 'Carry at least 1.5 litres of water: there is none on the cliffs.',
        pt: 'Leve pelo menos 1,5 litros de água: não há nenhuma nas falésias.' },
      { en: 'Cane juice and any agreed drink unlock the same last filter: nobody needs alcohol to finish the story.',
        pt: 'O sumo de cana e qualquer bebida combinada desbloqueiam o mesmo filtro final: ninguém precisa de álcool para terminar a história.' }
    ],
    sources: [
      { label: { en: 'Lusa / Agroportal — a former borracheiro recalls carrying wine on his back (4 September 2022)', pt: 'Lusa / Agroportal — antigo borracheiro recorda o transporte de vinho às costas (4 de setembro de 2022)' },
        url: 'https://www.agroportal.pt/antigo-borracheiro-recorda-vida-dura-do-transporte-de-vinho-as-costas-na-madeira/' },
      { label: { en: 'Elucidário Madeirense — Porto da Cruz', pt: 'Elucidário Madeirense — Porto da Cruz' }, url: 'https://elucidariomadeirense.pt/en/articles/2862' },
      { label: { en: 'Elucidário Madeirense — Mills', pt: 'Elucidário Madeirense — Engenhos' }, url: 'https://elucidariomadeirense.pt/en/articles/1223' },
      { label: { en: 'Diário de Notícias — Madeira rum and the Porto da Cruz mill', pt: 'Diário de Notícias — o rum da Madeira e o engenho do Porto da Cruz' }, url: 'https://www.dn.pt/viver/rum-a-mais-doce-historia-da-madeira-16962341.html' },
      { label: { en: 'Visit Machico — Vereda da Boca do Risco and Larano', pt: 'Visit Machico — Vereda da Boca do Risco e Larano' }, url: 'https://www.visitmachico.com/sentir/natureza-terra/veredas-e-levadas/d/886-vereda-da-boca-do-risco-e-larano' },
      { label: { en: 'Trailforks — Boca do Risco (position)', pt: 'Trailforks — Boca do Risco (posição)' }, url: 'https://trailforks.com/trails/vereda-boca-do-risco' }
    ],
    chapters: [
      {
        id: 'larano-h1', n: 1,
        title: { en: 'The Mouth of Risk', pt: 'A Boca do Risco' },
        place: { en: 'Boca do Risco, the gap above the north coast', pt: 'Boca do Risco, a portela sobre a costa norte' },
        quote: { en: '“One step through the gap and the whole north coast opens. Hold on to your cap.”', pt: '«Um passo pela portela e toda a costa norte se abre. Segure o boné.»' },
        story: {
          en: 'The climb from Machico ends at a gap in the ridge. On the other side the cliffs fall to the Atlantic and the path turns west towards Porto da Cruz, with the São Lourenço peninsula behind you. The camera puts you in front of that coast and lets the wind do the rest.',
          pt: 'A subida desde Machico termina numa portela na crista. Do outro lado as falésias caem para o Atlântico e o caminho vira para oeste, em direção ao Porto da Cruz, com a península de São Lourenço atrás de si. A câmara põe-no em frente a essa costa e deixa o vento fazer o resto.'
        },
        source: { en: 'Visit Machico — Vereda da Boca do Risco and Larano; position from Trailforks', pt: 'Visit Machico — Vereda da Boca do Risco e Larano; posição do Trailforks' },
        notice: { en: 'The backdrop is a real photo of this coast (Gerda Arendt, CC BY-SA 4.0). The gulls, the gust and the flying cap are effects.', pt: 'O fundo é uma fotografia real desta costa (Gerda Arendt, CC BY-SA 4.0). As gaivotas, a rajada e o boné que voa são efeitos.' },
        filter: {
          id: 'risco-wind',
          en: 'Mouth of Risk: the real coast seen from the path appears behind the visitor, with sea haze and gulls. Everyone gets a hiking cap. Opening the mouth calls a gust: wind streaks cross the frame and the cap flies away and comes back.',
          pt: 'Boca do Risco: a costa real vista do caminho aparece atrás do visitante, com bruma do mar e gaivotas. Todos recebem um boné. Abrir a boca chama uma rajada: riscos de vento atravessam a imagem e o boné voa e regressa.'
        },
        unlock: { type: 'gps', radiusM: 150,
          points: [{ lat: 32.75536, lon: -16.77240, label: { en: 'Boca do Risco', pt: 'Boca do Risco' }, status: 'confirmed' }] },
        tier: 'hidden', km: 0, offTrail: false
      },
      {
        id: 'larano-h2', n: 2,
        title: { en: 'The Wine Carriers', pt: 'Os Borracheiros' },
        place: { en: 'Larano, where the cliff path meets the road', pt: 'Larano, onde o caminho da falésia chega à estrada' },
        quote: { en: '“Ten or fifteen of us, out before dawn, with the wine on our backs.”', pt: '«Dez ou quinze, saídos ainda de noite, com o vinho às costas.»' },
        story: {
          en: 'A borracho is a whole goatskin, cleaned, turned inside out and dried in the sun, used to carry wine. Borracheiros from Porto da Cruz walked in groups to Funchal, Machico and Caniçal, sometimes with the owner alongside to make sure all the wine arrived. Roads and fewer vineyards ended the trade; a local cultural group keeps its memory.',
          pt: 'Um borracho é uma pele de cabra inteira, limpa, virada do avesso e seca ao sol, usada para transportar vinho. Os borracheiros do Porto da Cruz seguiam em grupo até ao Funchal, a Machico e ao Caniçal, por vezes com o patrão ao lado para garantir que o vinho chegava todo. As estradas e a redução da vinha acabaram com o ofício; um grupo cultural da terra mantém a memória.'
        },
        source: { en: 'Lusa / Agroportal — interview with a former borracheiro (2022)', pt: 'Lusa / Agroportal — entrevista a um antigo borracheiro (2022)' },
        notice: { en: 'The source does not say which paths the carriers took: placing them on this one is a creative choice. The quote is a paraphrase of the interview, not a literal citation. Provisional location.', pt: 'A fonte não diz que caminhos os borracheiros seguiam: colocá-los neste é uma escolha criativa. A citação é uma paráfrase da entrevista, não uma transcrição. Localização provisória.' },
        filter: {
          id: 'borracho',
          en: 'The wine carrier: each visitor carries a goatskin on a strap. Tilting the head makes it slosh; opening the mouth sends a thin stream of grape must from the spout to the mouth, and a long sip earns a “Saúde!”.',
          pt: 'O borracheiro: cada visitante leva um borracho a tiracolo. Inclinar a cabeça fá-lo balançar; abrir a boca lança um fio de mosto do gargalo até à boca, e um gole comprido vale um «Saúde!».'
        },
        unlock: { type: 'gps', radiusM: 150, provisional: true,
          points: [{ lat: 32.76147, lon: -16.80457, label: { en: 'Larano, end of the app’s trail line', pt: 'Larano, fim do traçado da app' }, status: 'estimate' }] },
        tier: 'hidden', km: 4.6, offTrail: false
      },
      {
        id: 'larano-h3', n: 3,
        title: { en: 'Steam Since 1927', pt: 'A Vapor Desde 1927' },
        place: { en: 'Engenhos do Norte, Porto da Cruz seafront', pt: 'Engenhos do Norte, frente-mar do Porto da Cruz' },
        quote: { en: '“When the cane comes in, the whole village hears the mill.”', pt: '«Quando a cana chega, toda a freguesia ouve o engenho.»' },
        story: {
          en: 'Madeira’s first sugar mill dates from 1452, and by the early 1900s the island had 51 mills. The one in Porto da Cruz opened in 1927 and still crushes cane with steam; it is described as the only steam-powered rum mill in Europe. Visitors can walk in and see the machines.',
          pt: 'O primeiro engenho de açúcar da Madeira é de 1452 e, no início do século XX, a ilha tinha 51 engenhos. O do Porto da Cruz abriu em 1927 e ainda mói a cana a vapor; é descrito como o único engenho de rum a vapor da Europa. Os visitantes podem entrar e ver as máquinas.'
        },
        source: { en: 'Elucidário Madeirense — Mills; Diário de Notícias — Madeira rum', pt: 'Elucidário Madeirense — Engenhos; Diário de Notícias — o rum da Madeira' },
        notice: { en: 'Off the trail, in the village. Estimated position. The quote and the whistle are creative; check the mill’s opening times and the cane season.', pt: 'Fora do percurso, na freguesia. Posição estimada. A citação e o apito são criativos; confirme o horário do engenho e a época da cana.' },
        filter: {
          id: 'mill-steam',
          en: 'Steam since 1927: a wool flat cap for everyone, sugar cane at the edges and a brass steam whistle. Opening the mouth blows the whistle, and steam shoots out of the visitor’s ears.',
          pt: 'A vapor desde 1927: um boné de lã para todos, cana-de-açúcar nas margens e um apito de latão. Abrir a boca faz soar o apito, e o vapor sai pelas orelhas do visitante.'
        },
        unlock: { type: 'gps', radiusM: 120,
          points: [{ lat: 32.7707, lon: -16.8255, label: { en: 'Engenhos do Norte', pt: 'Engenhos do Norte' }, status: 'estimate' }] },
        tier: 'hidden', km: null, offTrail: true
      },
      {
        id: 'larano-h4', n: 4,
        title: { en: 'From Cliff to Glass', pt: 'Da Falésia ao Copo' },
        place: { en: 'A participating business in Porto da Cruz (partner to be confirmed)', pt: 'Um negócio participante no Porto da Cruz (parceiro por confirmar)' },
        quote: { en: '“You crossed the cliff. Now raise the glass.”', pt: '«Atravessou a falésia. Agora erga o copo.»' },
        story: {
          en: 'The walk ends at a table under Penha d’Águia, the rock that rises almost 600 metres above the sea between Porto da Cruz and Faial. Fresh cane juice, pressed from the same cane the mill uses, makes a toast everyone can share.',
          pt: 'A caminhada acaba numa mesa debaixo da Penha d’Águia, a rocha que se ergue quase 600 metros acima do mar entre o Porto da Cruz e o Faial. O sumo de cana fresco, espremido da mesma cana que o engenho usa, faz um brinde em que todos podem entrar.'
        },
        source: { en: 'Elucidário Madeirense — Porto da Cruz (Penha d’Águia). The toast is a creative device.', pt: 'Elucidário Madeirense — Porto da Cruz (Penha d’Águia). O brinde é um recurso criativo.' },
        notice: {
          en: 'Unlocked with a QR code that the participating business gives after an agreed purchase. Cane juice, or any other agreed drink, unlocks the same filter. No partner is confirmed yet, and no discount or free drink is assumed.',
          pt: 'Desbloqueia-se com um código QR que o negócio participante entrega após uma compra combinada. O sumo de cana, ou outra bebida combinada, desbloqueia o mesmo filtro. Ainda não há nenhum parceiro confirmado e não se pressupõe desconto nem bebida grátis.'
        },
        filter: {
          id: 'cane-toast',
          en: 'From Cliff to Glass: a crown of sugar-cane leaves for everyone and a glass of cane juice to drag. Bringing the glass to the mouth makes the toast: the glass tips, sparks fly and “Saúde!” appears.',
          pt: 'Da Falésia ao Copo: uma coroa de folhas de cana para todos e um copo de sumo de cana para arrastar. Levar o copo à boca faz o brinde: o copo inclina-se, saltam faíscas e aparece «Saúde!».'
        },
        unlock: { type: 'qr', demoCode: 'MTT-LARANO-TOAST-DEMO',
          where: { lat: 32.7712, lon: -16.8262, label: { en: 'Porto da Cruz seafront (the partner is still to be confirmed)', pt: 'Frente-mar do Porto da Cruz (o parceiro ainda está por confirmar)' }, status: 'estimate' } },
        tier: 'hidden', km: null, offTrail: true
      }
    ]
  },

  /* ------------------------------------------------------------------
     Porto Santo · The Other Island (story entry on PS PR 2, the Pico do Castelo trail)
     Content from the mentor's "Porto Santo" trail briefing (Elucidário Madeirense, Visit Madeira,
     Porto Santo Biosphere Reserve, Câmara do Porto Santo). Coordinates: only Pico do Castelo is
     confirmed (Wikipedia). Chapter 3 is on PS PR 1 and chapter 4 is a QR chapter, both off this
     trail. The filter interactions are creative.
     ------------------------------------------------------------------ */
  'ps-pr-2': {
    slug: 'other-island',
    status: 'playable',
    title: { en: 'The Other Island', pt: 'A Outra Ilha' },
    character: { en: 'The lookout of Pico do Castelo', pt: 'O vigia do Pico do Castelo' },
    area: { en: 'Porto Santo, the north-east peaks', pt: 'Porto Santo, os picos do nordeste' },
    summary: {
      en: 'A refuge from pirates, a forest planted by hand, a wall of basalt prisms and the island’s own bread: four stickers across Porto Santo’s quiet peaks.',
      pt: 'Um refúgio contra piratas, uma floresta plantada à mão, uma parede de prismas de basalto e o pão da ilha: quatro cromos pelos picos calmos do Porto Santo.'
    },
    intro: {
      en: 'Porto Santo was the first of the Portuguese discoveries, in 1418, and for centuries its people ran to Pico do Castelo when sails appeared. Today the peak is green because one man spent twenty years planting it. The story starts at the fort and ends at the table.',
      pt: 'O Porto Santo foi a primeira das descobertas portuguesas, em 1418, e durante séculos a população fugia para o Pico do Castelo quando apareciam velas. Hoje o pico é verde porque um homem passou vinte anos a plantá-lo. A história começa no forte e acaba à mesa.'
    },
    connection: {
      en: 'Visit Madeira describes the remains of a small 16th-century fort on the summit, built to shelter the population from pirate raids, with some cannons still there, and the bust of António Schiappa de Azevedo, who led the reforestation. The Elucidário Madeirense calls the fort “more of a refuge than a stronghold” and records the sack of the island in 1617.',
      pt: 'O Visit Madeira descreve os vestígios de uma pequena fortaleza do século XVI no cume, erguida para abrigar a população dos ataques de piratas, onde restam alguns canhões, e o busto de António Schiappa de Azevedo, que conduziu a arborização. O Elucidário Madeirense chama ao forte «mais um refúgio do que uma fortaleza» e regista o saque da ilha em 1617.'
    },
    whyAlternative: {
      en: 'Porto Santo’s three official trails are far quieter than Madeira’s icons, above all outside summer, and the island has a ferry and a table waiting.',
      pt: 'Os três percursos oficiais do Porto Santo são muito mais calmos do que os ícones da Madeira, sobretudo fora do verão, e a ilha tem um ferry e uma mesa à espera.'
    },
    durationText: { en: 'PS PR 2 is 3.2 km or 4.6 km depending on the side of Pico do Facho you choose; the four chapters fit in one day on the island', pt: 'O PS PR 2 tem 3,2 km ou 4,6 km consoante o lado do Pico do Facho que escolher; os quatro capítulos cabem num dia na ilha' },
    routeNote: { en: 'Chapter 3 is on PS PR 1 (Pico Branco), a short drive away. Check the status and access fees of each trail with IFCN before going.', pt: 'O capítulo 3 fica no PS PR 1 (Pico Branco), a uma curta distância de carro. Confirme o estado e as taxas de acesso de cada percurso junto do IFCN antes de ir.' },
    pointsNote: {
      en: 'Only the Pico do Castelo point is confirmed. The forest and Rocha Quebrada points are estimates. The last chapter has no GPS point: it opens with the QR code of a participating bakery or restaurant.',
      pt: 'Só o ponto do Pico do Castelo está confirmado. Os pontos da floresta e da Rocha Quebrada são estimativas. O último capítulo não tem ponto GPS: abre com o código QR de uma padaria ou restaurante participante.'
    },
    evidence: {
      en: 'The fort, its cannons, the 1617 raid, the reforestation by Schiappa de Azevedo, the Rocha Quebrada and the Porto Santo bolo do caco are documented in the sources. Firing the cannon, the pirate-ship counter, planting pines with your mouth and the singing basalt organ are creative proposals.',
      pt: 'O forte, os canhões, o saque de 1617, a arborização de Schiappa de Azevedo, a Rocha Quebrada e o bolo do caco do Porto Santo estão documentados nas fontes. Disparar o canhão, a contagem de navios piratas, plantar pinheiros com a boca e o órgão de basalto que canta são propostas criativas.'
    },
    facts: [
      { value: { en: '437 m', pt: '437 m' }, label: { en: 'Pico do Castelo', pt: 'Pico do Castelo' } },
      { value: { en: '4', pt: '4' }, label: { en: 'story chapters', pt: 'capítulos da história' } },
      { value: { en: '1418', pt: '1418' }, label: { en: 'the first discovery', pt: 'a primeira descoberta' } }
    ],
    safety: [
      { en: 'Little shade on the peaks and strong wind on the ridges: carry water, a hat and sun protection.', pt: 'Pouca sombra nos picos e vento forte nas cristas: leve água, chapéu e proteção solar.' },
      { en: 'Stay on the path inside the geosite and on the steep, stony sections near Pico Branco.', pt: 'Mantenha-se no caminho dentro do geossítio e nos troços íngremes e pedregosos junto ao Pico Branco.' },
      { en: 'Stop in a safe place before opening the camera. Do not climb on the real cannons.', pt: 'Pare num sítio seguro antes de abrir a câmara. Não suba para os canhões verdadeiros.' }
    ],
    sources: [
      { label: { en: 'Visit Madeira — Pico do Castelo viewpoint', pt: 'Visit Madeira — Miradouro do Pico do Castelo' }, url: 'https://visitmadeira.com/pt/onde-ir/porto-santo/a-descoberta-da-ilha/miradouro-do-pico-do-castelo/' },
      { label: { en: 'Visit Madeira — PS PR 2 Vereda do Pico do Castelo', pt: 'Visit Madeira — PS PR 2 Vereda do Pico do Castelo' }, url: 'https://visitmadeira.com/pt/o-que-fazer/exploradores-da-natureza/atividades/caminhadas/ps-pr-2-vereda-do-pico-do-castelo/' },
      { label: { en: 'Elucidário Madeirense — Fortress of the Pico', pt: 'Elucidário Madeirense — Fortaleza do Pico' }, url: 'https://elucidariomadeirense.pt/en/articles/2782' },
      { label: { en: 'Elucidário Madeirense — Porto Santo', pt: 'Elucidário Madeirense — Porto Santo' }, url: 'https://elucidariomadeirense.pt/en/articles/2870' },
      { label: { en: 'Visit Madeira — PS PR 1 Vereda do Pico Branco e Terra Chã', pt: 'Visit Madeira — PS PR 1 Vereda do Pico Branco e Terra Chã' }, url: 'https://visitmadeira.com/pt/o-que-fazer/exploradores-da-natureza/atividades/caminhadas/ps-pr-1-vereda-do-pico-branco-e-terra-cha/' },
      { label: { en: 'Porto Santo Biosphere Reserve — Gastronomy', pt: 'Reserva da Biosfera do Porto Santo — Gastronomia' }, url: 'https://portosantobiosfera.madeira.gov.pt/en/cultural-heritage/intangible-heritage/gastronomy.html' },
      { label: { en: 'Câmara do Porto Santo — natural and cultural guide (windmills)', pt: 'Câmara do Porto Santo — guia natural e cultural (moinhos)' }, url: 'https://cm-portosanto.pt/wp-content/uploads/LOW_Guia_NaturalCultural_PT.pdf' }
    ],
    chapters: [
      {
        id: 'ps-h1', n: 1,
        title: { en: 'The Castle That Was a Refuge', pt: 'O Castelo Que Era Refúgio' },
        place: { en: 'Pico do Castelo, by the cannons', pt: 'Pico do Castelo, junto aos canhões' },
        quote: { en: '“Sails on the horizon! Everyone up to the peak!”', pt: '«Velas no horizonte! Todos para o pico!»' },
        story: {
          en: 'At 437 metres, this peak was where the islanders hid when pirates landed. A small fort was built here in the 16th century and a few of its cannons remain. The Elucidário calls it more of a refuge than a stronghold; raiders still sacked the island in 1617.',
          pt: 'A 437 metros, era neste pico que os porto-santenses se escondiam quando os piratas desembarcavam. No século XVI ergueu-se aqui uma pequena fortaleza, de que restam alguns canhões. O Elucidário diz que era mais um refúgio do que uma fortaleza; os corsários saquearam a ilha na mesma em 1617.'
        },
        source: { en: 'Visit Madeira — Pico do Castelo viewpoint; Elucidário Madeirense — Fortress of the Pico', pt: 'Visit Madeira — Miradouro do Pico do Castelo; Elucidário Madeirense — Fortaleza do Pico' },
        notice: { en: 'The quote, the shot and the count of ships are playful inventions.', pt: 'A citação, o tiro e a contagem de navios são invenções lúdicas.' },
        filter: {
          id: 'ps-cannon',
          en: 'The refuge’s cannon: a rusted iron cannon on its stone plinth sits in the foreground. Anyone opening their mouth fires it: flash, recoil, smoke, a flying ball, “BUM!” and one more pirate ship turned away.',
          pt: 'O canhão do refúgio: um canhão de ferro enferrujado, no seu plinto de pedra, fica em primeiro plano. Quem abrir a boca dispara-o: clarão, recuo, fumo, uma bala a voar, «BUM!» e mais um navio pirata afastado.'
        },
        unlock: { type: 'gps', radiusM: 150,
          points: [{ lat: 33.080750, lon: -16.333972, label: { en: 'Pico do Castelo', pt: 'Pico do Castelo' }, status: 'confirmed' }] },
        tier: 'hidden', km: 3.2, offTrail: false
      },
      {
        id: 'ps-h2', n: 2,
        title: { en: 'A Forest Planted by Hand', pt: 'Uma Floresta Plantada à Mão' },
        place: { en: 'The forest track of PS PR 2, from Moledo', pt: 'O caminho florestal do PS PR 2, a partir do Moledo' },
        quote: { en: '“Twenty years, one tree at a time.”', pt: '«Vinte anos, uma árvore de cada vez.»' },
        story: {
          en: 'This peak was once almost bare. Forestry officer António Schiappa de Azevedo spent about twenty years planting the woods around it, and his bust stands at the top. The trail passes Aleppo pines and native dragon trees.',
          pt: 'Este pico já foi quase despido. O regente florestal António Schiappa de Azevedo passou cerca de vinte anos a plantar a mata à sua volta, e o seu busto está no cimo. O percurso passa por pinheiros-de-alepo e dragoeiros indígenas.'
        },
        source: { en: 'Elucidário Madeirense — Porto Santo; Visit Madeira — PS PR 2', pt: 'Elucidário Madeirense — Porto Santo; Visit Madeira — PS PR 2' },
        notice: { en: 'Provisional location at the Moledo trailhead: a stopping point on the forest track still has to be chosen. The quote is creative.', pt: 'Localização provisória no início do percurso, no Moledo: falta escolher um ponto de paragem no caminho florestal. A citação é criativa.' },
        filter: {
          id: 'ps-forest',
          en: 'A forest planted by hand: every time someone opens their mouth a pine grows behind the visitors, up to sixteen, and the light turns greener. A counter shows the pines planted.',
          pt: 'Uma floresta plantada à mão: sempre que alguém abre a boca cresce um pinheiro atrás dos visitantes, até dezasseis, e a luz fica mais verde. Um contador mostra os pinheiros plantados.'
        },
        unlock: { type: 'gps', radiusM: 150, provisional: true,
          points: [{ lat: 33.090422, lon: -16.323188, label: { en: 'Moledo, start of PS PR 2', pt: 'Moledo, início do PS PR 2' }, status: 'estimate' }] },
        tier: 'hidden', km: 0, offTrail: false
      },
      {
        id: 'ps-h3', n: 3,
        title: { en: 'Basalt Prisms', pt: 'Prismas de Basalto' },
        place: { en: 'Rocha Quebrada, on PS PR 1 to Pico Branco', pt: 'Rocha Quebrada, no PS PR 1 para o Pico Branco' },
        quote: { en: '“The island was built in columns. Sing, and listen for the echo.”', pt: '«A ilha foi feita em colunas. Cante e escute o eco.»' },
        story: {
          en: 'The trail to Pico Branco is cut through the Rocha Quebrada, an enormous prismatic rock where cooling lava cracked into columns. Porto Santo has ten classified geosites; the best-known columns are at Pico de Ana Ferreira.',
          pt: 'A vereda para o Pico Branco foi aberta através da Rocha Quebrada, uma enorme rocha prismática onde a lava, ao arrefecer, estalou em colunas. O Porto Santo tem dez geossítios classificados; as colunas mais conhecidas estão no Pico de Ana Ferreira.'
        },
        source: { en: 'Visit Madeira — PS PR 1 official route description', pt: 'Visit Madeira — descrição oficial do percurso PS PR 1' },
        notice: { en: 'On another trail (PS PR 1), which has an access fee. Estimated position. The singing organ is a creative effect: the real columns do not move.', pt: 'Noutro percurso (PS PR 1), que tem taxa de acesso. Posição estimada. O órgão que canta é um efeito criativo: as colunas verdadeiras não se mexem.' },
        filter: {
          id: 'ps-prisms',
          en: 'Basalt organ: hexagonal columns rise behind and around the visitors like organ pipes. Opening the mouth to sing makes them grow and tremble, with sound rings spreading from the singer.',
          pt: 'Órgão de basalto: colunas hexagonais erguem-se atrás e à volta dos visitantes como tubos de órgão. Abrir a boca para cantar fá-las crescer e tremer, com anéis de som a sair de quem canta.'
        },
        unlock: { type: 'gps', radiusM: 150, provisional: true,
          points: [{ lat: 33.0900, lon: -16.3060, label: { en: 'Rocha Quebrada (PS PR 1)', pt: 'Rocha Quebrada (PS PR 1)' }, status: 'estimate' }] },
        tier: 'hidden', km: null, offTrail: true
      },
      {
        id: 'ps-h4', n: 4,
        title: { en: 'The Original Bolo do Caco', pt: 'O Bolo do Caco Original' },
        place: { en: 'A participating bakery or restaurant on Porto Santo (partner to be confirmed)', pt: 'Uma padaria ou restaurante participante no Porto Santo (parceiro por confirmar)' },
        quote: { en: '“Thicker, bigger and no sweet potato: this is how the island bakes it.”', pt: '«Mais grosso, maior e sem batata-doce: é assim que a ilha o faz.»' },
        story: {
          en: 'Bolo do caco is bread baked on a hot basalt stone, the caco. Porto Santo’s version is thicker and bigger, and has no sweet potato. Windmills once ground the island’s grain; some historians date the first one to 1794.',
          pt: 'O bolo do caco é pão cozido sobre uma pedra de basalto quente, o caco. A versão do Porto Santo é mais grossa e maior, e não leva batata-doce. Os moinhos de vento moíam o cereal da ilha; alguns historiadores datam o primeiro de 1794.'
        },
        source: { en: 'Porto Santo Biosphere Reserve — Gastronomy; Câmara do Porto Santo — natural and cultural guide', pt: 'Reserva da Biosfera do Porto Santo — Gastronomia; Câmara do Porto Santo — guia natural e cultural' },
        notice: {
          en: 'Unlocked with a QR code that the participating business gives after an agreed purchase. No partner is confirmed yet, and no discount or free bread is assumed.',
          pt: 'Desbloqueia-se com um código QR que o negócio participante entrega após uma compra combinada. Ainda não há nenhum parceiro confirmado e não se pressupõe desconto nem pão grátis.'
        },
        filter: {
          id: 'ps-caco',
          en: 'The original bolo do caco: a warm bolo do caco with garlic butter to drag, and a Porto Santo windmill turning in the corner. Bring the bread to the mouth and open wide to take a bite; five bites and it is gone, with crumbs flying.',
          pt: 'O bolo do caco original: um bolo do caco quente com manteiga de alho para arrastar, e um moinho do Porto Santo a rodar no canto. Leve o pão à boca e abra-a bem para dar uma dentada; cinco dentadas e acabou, com migalhas a voar.'
        },
        unlock: { type: 'qr', demoCode: 'MTT-PS-CACO-DEMO',
          where: { lat: 33.0870, lon: -16.3380, label: { en: 'Camacha, Porto Santo (the partner is still to be confirmed)', pt: 'Camacha, Porto Santo (o parceiro ainda está por confirmar)' }, status: 'estimate' } },
        tier: 'hidden', km: null, offTrail: true
      }
    ]
  }
};
