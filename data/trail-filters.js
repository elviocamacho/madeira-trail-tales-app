/* Camera filters for the Larano and Porto Santo stickers (PR #4).
   The story packs in data/larano-story.js and data/porto-santo-story.js replace the
   'larano' and 'ps-pr-*' entries of data/stories.js, so the filter of each sticker is
   attached here, by chapter id, after those packs have loaded. The filters themselves
   are drawn in camera/filters.js. */
(() => {
  const FILTERS = {
    "larano-h1": {
      "id": "risco-wind",
      "en": "Mouth of Risk: the real coast seen from the path appears behind the visitor, with sea haze and gulls. Everyone gets a hiking cap. Opening the mouth calls a gust: wind streaks cross the frame and the cap flies away and comes back.",
      "pt": "Boca do Risco: a costa real vista do caminho aparece atrás do visitante, com bruma do mar e gaivotas. Todos recebem um boné. Abrir a boca chama uma rajada: riscos de vento atravessam a imagem e o boné voa e regressa."
    },
    "larano-h2": {
      "id": "borracho",
      "en": "The wine carrier: each visitor carries a goatskin on a strap. Tilting the head makes it slosh; opening the mouth sends a thin stream of grape must from the spout to the mouth, and a long sip earns a “Saúde!”.",
      "pt": "O borracheiro: cada visitante leva um borracho a tiracolo. Inclinar a cabeça fá-lo balançar; abrir a boca lança um fio de mosto do gargalo até à boca, e um gole comprido vale um «Saúde!»."
    },
    "larano-h4": {
      "id": "mill-steam",
      "en": "Steam since 1927: a wool flat cap for everyone, sugar cane at the edges and a brass steam whistle. Opening the mouth blows the whistle, and steam shoots out of the visitor’s ears.",
      "pt": "A vapor desde 1927: um boné de lã para todos, cana-de-açúcar nas margens e um apito de latão. Abrir a boca faz soar o apito, e o vapor sai pelas orelhas do visitante."
    },
    "larano-h5": {
      "id": "cane-toast",
      "en": "From Cliff to Glass: a crown of sugar-cane leaves for everyone and a glass of cane juice to drag. Bringing the glass to the mouth makes the toast: the glass tips, sparks fly and “Saúde!” appears.",
      "pt": "Da Falésia ao Copo: uma coroa de folhas de cana para todos e um copo de sumo de cana para arrastar. Levar o copo à boca faz o brinde: o copo inclina-se, saltam faíscas e aparece «Saúde!»."
    },
    "ps-pr-2-q2": {
      "id": "ps-cannon",
      "en": "The refuge’s cannon: a rusted iron cannon on its stone plinth sits in the foreground. Anyone opening their mouth fires it: flash, recoil, smoke, a flying ball, “BUM!” and one more pirate ship turned away.",
      "pt": "O canhão do refúgio: um canhão de ferro enferrujado, no seu plinto de pedra, fica em primeiro plano. Quem abrir a boca dispara-o: clarão, recuo, fumo, uma bala a voar, «BUM!» e mais um navio pirata afastado."
    },
    "ps-pr-3-q3": {
      "id": "ps-forest",
      "en": "A forest planted by hand: every time someone opens their mouth a pine grows behind the visitors, up to sixteen, and the light turns greener. A counter shows the pines planted.",
      "pt": "Uma floresta plantada à mão: sempre que alguém abre a boca cresce um pinheiro atrás dos visitantes, até dezasseis, e a luz fica mais verde. Um contador mostra os pinheiros plantados."
    },
    "ps-pr-1-q4": {
      "id": "ps-prisms",
      "en": "Basalt organ: hexagonal columns rise behind and around the visitors like organ pipes. Opening the mouth to sing makes them grow and tremble, with sound rings spreading from the singer.",
      "pt": "Órgão de basalto: colunas hexagonais erguem-se atrás e à volta dos visitantes como tubos de órgão. Abrir a boca para cantar fá-las crescer e tremer, com anéis de som a sair de quem canta."
    },
    "ps-q5": {
      "id": "ps-caco",
      "en": "The original bolo do caco: a warm bolo do caco with garlic butter to drag, and a Porto Santo windmill turning in the corner. Bring the bread to the mouth and open wide to take a bite; five bites and it is gone, with crumbs flying.",
      "pt": "O bolo do caco original: um bolo do caco quente com manteiga de alho para arrastar, e um moinho do Porto Santo a rodar no canto. Leve o pão à boca e abra-a bem para dar uma dentada; cinco dentadas e acabou, com migalhas a voar."
    }
  };
  for (const story of Object.values(window.STORIES || {})) {
    for (const ch of story.chapters || []) {
      if (FILTERS[ch.id] && !ch.filter) ch.filter = FILTERS[ch.id];
    }
  }
})();
