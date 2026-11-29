/* Canvas camera filters. Each filter: { id, name, options?, draw(ctx, W, H, t, s) }
 * s = per-session state { anchor:{x,y} (0..1), scale, option, particles }.
 * Filters are drawn on top of the camera frame every animation frame and
 * baked into the captured photo. PR 22 and PR 15 filters are procedural plus a few renders in
 * camera/assets/; the Larano and Porto Santo filters also use the trail photos in img/trails/ as backdrops. */
(function (MTT) {
  const TAU = Math.PI * 2;

  /* Laurel leaf: lanceolate shape, two-tone gradient, midrib and soft shadow. */
  function leaf(ctx, x, y, len, ang, col, shade = 0) {
    ctx.save(); ctx.translate(x, y); ctx.rotate(ang);
    const w = len * 0.24;
    ctx.beginPath(); ctx.moveTo(0, 0);
    ctx.bezierCurveTo(len * 0.25, -w * 1.25, len * 0.7, -w * 0.95, len, 0);
    ctx.bezierCurveTo(len * 0.7, w * 0.95, len * 0.25, w * 1.25, 0, 0);
    const g = ctx.createLinearGradient(0, -w, 0, w);
    g.addColorStop(0, shade ? '#1d3f22' : '#5fa45a'); g.addColorStop(0.5, col); g.addColorStop(1, shade ? '#10261a' : '#24502d');
    ctx.shadowColor = 'rgba(0,0,0,.35)'; ctx.shadowBlur = len * 0.12; ctx.shadowOffsetY = len * 0.04;
    ctx.fillStyle = g; ctx.fill();
    ctx.shadowColor = 'transparent';
    ctx.strokeStyle = 'rgba(230,240,200,.45)'; ctx.lineWidth = Math.max(1, len * 0.025);
    ctx.beginPath(); ctx.moveTo(len * 0.05, 0); ctx.quadraticCurveTo(len * 0.5, -w * 0.15, len * 0.93, 0); ctx.stroke();
    ctx.restore();
  }

  /* Drop-in art: a PNG in assets/<filter-id>.png (e.g. rendered in Blender with a
   * transparent background) replaces the procedural headpiece and is placed on
   * the tracked face. Files live in camera/assets/ (Blender renders). */
  const assets = {};
  MTT.filterAssets = MTT.filterAssets || ['laurel-lamp', 'lamp', 'firecrest', 'beef', 'valley.jpg', 'witches-forest.jpg', 'vine-crown', 'wine-glass'];
  MTT.loadFilterAssets = function () {
    for (const file of MTT.filterAssets || []) {
      const id = file.replace(/\.(png|jpe?g|webp)$/, ''), im = new Image();
      im.onload = () => { assets[id] = im; };
      im.src = `camera/assets/${file.includes('.') ? file : file + '.png'}`;
    }
  };
  function drawAsset(ctx, id, face, spec) {
    const im = assets[id]; if (!im || !face) return false;
    const w = face.w * spec.width, h = w * (im.naturalHeight / im.naturalWidth);
    ctx.save(); ctx.translate(face.cx, face.cy); ctx.rotate(face.angle);
    ctx.drawImage(im, -w / 2, -h * spec.anchorY + face.h * spec.dy, w, h);
    ctx.restore(); return true;
  }

  /* Laurel wreath worn on the head: an ellipse band centred above the forehead.
   * Back half is drawn first and darker, front half on top, leaves sweep back. */
  function wreath(ctx, cx, cy, rx, angle, t) {
    const ry = rx * 0.26, n = 8, len = rx * 0.62;
    const greens = ['#3f8a4a', '#2e6b34', '#4f9a52', '#357a3c'];
    ctx.save(); ctx.translate(cx, cy); ctx.rotate(angle);
    const sway = (i) => Math.sin(t / 650 + i * 1.7) * 0.05;
    // back of the wreath: darker leaves peeking above the head
    for (let i = 0; i < 10; i++) {
      const u = -0.95 + (i / 9) * 1.9;
      const x = rx * u, y = -ry * Math.sqrt(1 - u * u);
      leaf(ctx, x, y, len * (0.45 + 0.12 * Math.sin(i * 2.3)), -Math.PI / 2 + u * 1.5 + sway(i), greens[i % 4], 1);
    }
    // twig band across the forehead
    ctx.strokeStyle = '#6b4a2a'; ctx.lineWidth = Math.max(2, rx * 0.04);
    ctx.beginPath(); ctx.ellipse(0, 0, rx, ry, 0, 0.1, Math.PI - 0.1); ctx.stroke();
    // front: two branches growing from the sides towards the centre, leaves up and out
    for (let i = 0; i < n; i++) {
      for (const side of [-1, 1]) {
        const u = side * (1 - i / n);
        const x = rx * u, y = ry * Math.sqrt(1 - u * u);
        const toward = side < 0 ? 0 : Math.PI; // tip points towards the front centre
        const k = len * (1 - i * 0.03);
        leaf(ctx, x, y, k, toward + side * 0.95 + sway(i), greens[(i + 1) % 4]);
        leaf(ctx, x, y, k * 0.85, toward + side * 0.35 + sway(i + 3), greens[(i + 3) % 4]);
      }
    }
    // dark laurel berries near the front
    for (let i = 0; i < 6; i++) {
      const u = (i - 2.5) * 0.17;
      const bx = rx * u, by = ry * Math.sqrt(1 - u * u) - len * 0.25;
      const g = ctx.createRadialGradient(bx - rx * 0.01, by - rx * 0.01, 0, bx, by, rx * 0.045);
      g.addColorStop(0, '#7a6a9a'); g.addColorStop(1, '#1d1428');
      ctx.fillStyle = g; ctx.beginPath(); ctx.arc(bx, by, rx * 0.045, 0, TAU); ctx.fill();
    }
    ctx.restore();
  }
  /* Where the headpiece goes: tracked face if any, otherwise the dragged anchor. */
  function headAnchor(s, W, H, face) {
    face = face || s.face;
    if (face) {
      const f = face, up = f.h * 0.0;
      return { x: f.cx + Math.sin(f.angle) * up, y: f.cy - Math.cos(f.angle) * up, rx: f.w * 0.62 * s.scale, angle: f.angle };
    }
    return { x: s.anchor.x * W, y: s.anchor.y * H, rx: W * 0.24 * s.scale, angle: 0 };
  }

  function vignette(ctx, W, H, col, inner = 0.45) {
    const g = ctx.createRadialGradient(W / 2, H / 2, Math.min(W, H) * inner * 0.6, W / 2, H / 2, Math.max(W, H) * 0.75);
    g.addColorStop(0, 'rgba(0,0,0,0)'); g.addColorStop(1, col);
    ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
  }

  function caption(ctx, W, H, title, sub) {
    const h = H * 0.085;
    const g = ctx.createLinearGradient(0, H - h * 1.8, 0, H);
    g.addColorStop(0, 'rgba(10,20,12,0)'); g.addColorStop(1, 'rgba(10,20,12,.85)');
    ctx.fillStyle = g; ctx.fillRect(0, H - h * 1.8, W, h * 1.8);
    ctx.fillStyle = '#fff6e0'; ctx.textAlign = 'left'; ctx.textBaseline = 'alphabetic';
    ctx.font = `800 ${Math.round(h * 0.42)}px 'Young Serif', Georgia, serif`;
    ctx.fillText(title, W * 0.05, H - h * 0.62);
    ctx.fillStyle = '#f0a43a'; ctx.font = `600 ${Math.round(h * 0.24)}px Raleway, system-ui, sans-serif`;
    ctx.fillText(sub, W * 0.05, H - h * 0.24);
  }

  /* Rising particles (embers / glow motes). */
  function particles(ctx, W, H, s, opt) {
    const P = s.particles || (s.particles = []);
    while (P.length < opt.count) P.push(spawn(W, H, opt, true));
    ctx.save(); ctx.globalCompositeOperation = 'lighter';
    for (let i = 0; i < P.length; i++) {
      const p = P[i];
      p.y -= p.v * H * 0.004; p.x += Math.sin(p.y / (H * 0.05) + p.ph) * W * 0.0015; p.life -= 0.006;
      if (p.y < H * opt.top || p.life <= 0) { P[i] = spawn(W, H, opt, false); continue; }
      const r = p.r * Math.min(W, H);
      const g = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, r * 3);
      g.addColorStop(0, `rgba(255,${opt.green + p.c},60,${0.9 * p.life})`);
      g.addColorStop(0.3, `rgba(255,${opt.green - 40 + p.c},20,${0.35 * p.life})`);
      g.addColorStop(1, 'rgba(255,60,0,0)');
      ctx.fillStyle = g; ctx.beginPath(); ctx.arc(p.x, p.y, r * 3, 0, TAU); ctx.fill();
    }
    ctx.restore();
  }
  function spawn(W, H, opt, anywhere) {
    return {
      x: Math.random() * W, y: anywhere ? H * (opt.top + Math.random() * (1 - opt.top)) : H * (0.95 + Math.random() * 0.1),
      v: 0.4 + Math.random() * 1.2, r: 0.002 + Math.random() * 0.004, ph: Math.random() * TAU, life: 0.6 + Math.random() * 0.4, c: Math.round(Math.random() * 60)
    };
  }

  function lamp(ctx, x, y, size, t) {
    const flick = 1 + Math.sin(t / 90) * 0.06 + Math.sin(t / 37) * 0.04;
    ctx.save(); ctx.globalCompositeOperation = 'lighter';
    const g = ctx.createRadialGradient(x, y - size * 0.55, 0, x, y - size * 0.55, size * 3.2 * flick);
    g.addColorStop(0, 'rgba(255,200,90,.75)'); g.addColorStop(0.35, 'rgba(255,140,40,.25)'); g.addColorStop(1, 'rgba(255,120,0,0)');
    ctx.fillStyle = g; ctx.fillRect(x - size * 4, y - size * 4, size * 8, size * 8);
    ctx.restore();
    const fx = x + size * 1.08, fy = y - size * 0.2, fh = size * 0.75 * flick;
    const art = assets.lamp;
    if (art) { // Blender render; the wick sits at (0.974, 0.136) of the image
      const w = size * 2.7, h = w * art.naturalHeight / art.naturalWidth;
      ctx.drawImage(art, fx - w * 0.974, fy - h * 0.136, w, h);
    } else {
    // clay bowl lamp with spout
    ctx.fillStyle = '#8a4b26';
    ctx.beginPath(); ctx.ellipse(x, y, size * 0.85, size * 0.38, 0, 0, Math.PI); ctx.fill();
    ctx.beginPath(); ctx.moveTo(x + size * 0.6, y); ctx.lineTo(x + size * 1.15, y - size * 0.18); ctx.lineTo(x + size * 0.75, y + size * 0.16); ctx.fill();
    ctx.fillStyle = '#b5683a'; ctx.beginPath(); ctx.ellipse(x, y, size * 0.85, size * 0.14, 0, 0, TAU); ctx.fill();
    ctx.fillStyle = '#3a2410'; ctx.beginPath(); ctx.ellipse(x, y, size * 0.6, size * 0.08, 0, 0, TAU); ctx.fill();
    }
    // flame
    const fg = ctx.createLinearGradient(fx, fy, fx, fy - fh);
    fg.addColorStop(0, '#ff7a1a'); fg.addColorStop(0.5, '#ffc24a'); fg.addColorStop(1, '#fff6d0');
    ctx.fillStyle = fg;
    ctx.beginPath(); ctx.moveTo(fx - size * 0.16, fy);
    ctx.quadraticCurveTo(fx - size * 0.2, fy - fh * 0.5, fx + Math.sin(t / 120) * size * 0.05, fy - fh);
    ctx.quadraticCurveTo(fx + size * 0.2, fy - fh * 0.5, fx + size * 0.16, fy); ctx.closePath(); ctx.fill();
  }

  const F = {};

  F['laurel-lamp'] = {
    id: 'laurel-lamp', tracked: true, name: 'Laurel lamp', chapter: 'ch1', draggable: true, lamp: true,
    hint: 'A laurel crown for everyone in the frame. Drag the oil lamp anywhere; − and + resize the crowns.',
    draw(ctx, W, H, t, s) {
      // warm lamplight grade
      ctx.save(); ctx.globalCompositeOperation = 'soft-light'; ctx.fillStyle = 'rgba(255,170,70,.45)'; ctx.fillRect(0, 0, W, H); ctx.restore();
      vignette(ctx, W, H, 'rgba(30,14,0,.7)');
      const lp = s.lamp || { x: 0.16, y: 0.8 }, lx = lp.x * W, ly = lp.y * H;
      const faces = s.faces && s.faces.length ? s.faces : [null];
      for (const f of faces) {
        if (f) { // light from the lamp falls on each face
          ctx.save(); ctx.globalCompositeOperation = 'soft-light';
          const g = ctx.createRadialGradient(lx, ly, 0, lx, ly, Math.hypot(W, H) * 0.6);
          g.addColorStop(0, 'rgba(255,190,90,.7)'); g.addColorStop(1, 'rgba(255,150,50,0)');
          ctx.fillStyle = g; ctx.beginPath(); ctx.arc(f.cx, f.cy + f.h * 0.5, f.h * 0.8, 0, TAU); ctx.fill(); ctx.restore();
        }
        if (!drawAsset(ctx, 'laurel-lamp', f, { width: 1.45 * s.scale, anchorY: 0.62, dy: -0.01 })) {
          const h = headAnchor(s, W, H, f);
          wreath(ctx, h.x, h.y, h.rx, h.angle, t);
        }
      }
      lamp(ctx, lx, ly, W * 0.09, t);
      caption(ctx, W, H, 'The Plateau of Laurels', 'Laurel & Lava · Chapter 1 · Chão dos Louros');
    }
  };

  /* Madeira firecrest (bis-bis, endemic): olive-green back, white brow,
   * black eye stripe, orange-yellow crown. Hops on the head and flutters. */
  function firecrest(ctx, x, y, size, t, facing) {
    const hop = Math.max(0, Math.sin(t / 260)) ** 3 * size * 0.5;
    const flap = Math.sin(t / 40) * (Math.sin(t / 1300) > 0.6 ? 1 : 0.08);
    ctx.save(); ctx.translate(x, y - hop); ctx.scale(facing, 1);
    ctx.fillStyle = 'rgba(0,0,0,.12)'; ctx.beginPath(); ctx.ellipse(0, hop + size * 0.5, size * 0.35, size * 0.07, 0, 0, TAU); ctx.fill();
    const art = assets.firecrest;
    if (art) { // Blender render, facing right, feet at the bottom edge
      const w = size * 3.0, h = w * art.naturalHeight / art.naturalWidth;
      const sq = 1 + (hop > 0 ? 0.04 : -0.03) * Math.sin(t / 130); // squash and stretch while hopping
      ctx.scale(1 / sq, sq);
      ctx.drawImage(art, -w * 0.5, size * 0.55 - h, w, h);
      ctx.restore(); return;
    }
    // legs
    ctx.strokeStyle = '#4a3a2a'; ctx.lineWidth = size * 0.06;
    ctx.beginPath(); ctx.moveTo(-size * 0.1, size * 0.35); ctx.lineTo(-size * 0.12, size * 0.55); ctx.moveTo(size * 0.1, size * 0.35); ctx.lineTo(size * 0.12, size * 0.55); ctx.stroke();
    // tail
    ctx.fillStyle = '#4f5f2e'; ctx.beginPath(); ctx.moveTo(-size * 0.45, size * 0.05); ctx.lineTo(-size * 1.0, -size * 0.05); ctx.lineTo(-size * 0.95, size * 0.2); ctx.closePath(); ctx.fill();
    // body
    const g = ctx.createRadialGradient(size * 0.1, -size * 0.1, size * 0.1, 0, 0, size * 0.7);
    g.addColorStop(0, '#c9cf8a'); g.addColorStop(0.5, '#8a9a45'); g.addColorStop(1, '#5d6e2c');
    ctx.fillStyle = g; ctx.beginPath(); ctx.ellipse(0, 0, size * 0.55, size * 0.42, -0.15, 0, TAU); ctx.fill();
    ctx.fillStyle = '#efe8d0'; ctx.beginPath(); ctx.ellipse(size * 0.12, size * 0.18, size * 0.32, size * 0.2, -0.2, 0, TAU); ctx.fill();
    // wing
    ctx.save(); ctx.translate(-size * 0.05, -size * 0.05); ctx.rotate(-0.3 - flap * 0.9);
    ctx.fillStyle = '#56682a'; ctx.beginPath(); ctx.ellipse(-size * 0.15, 0, size * 0.38, size * 0.2, 0, 0, TAU); ctx.fill();
    ctx.strokeStyle = '#f2f0e0'; ctx.lineWidth = size * 0.04; ctx.beginPath(); ctx.moveTo(-size * 0.4, size * 0.02); ctx.lineTo(size * 0.1, size * 0.02); ctx.stroke();
    ctx.restore();
    // head
    const hx = size * 0.42, hy = -size * 0.32, hr = size * 0.3;
    ctx.fillStyle = '#7d8f3c'; ctx.beginPath(); ctx.arc(hx, hy, hr, 0, TAU); ctx.fill();
    ctx.fillStyle = '#ff9a1a'; ctx.beginPath(); ctx.ellipse(hx - hr * 0.1, hy - hr * 0.78, hr * 0.75, hr * 0.28, 0.1, 0, TAU); ctx.fill(); // crown
    ctx.fillStyle = '#ffd24a'; ctx.beginPath(); ctx.ellipse(hx - hr * 0.1, hy - hr * 0.72, hr * 0.5, hr * 0.15, 0.1, 0, TAU); ctx.fill();
    ctx.strokeStyle = '#111'; ctx.lineWidth = hr * 0.18; ctx.beginPath(); ctx.moveTo(hx - hr * 0.7, hy - hr * 0.42); ctx.lineTo(hx + hr * 0.6, hy - hr * 0.42); ctx.stroke();
    ctx.strokeStyle = '#fff'; ctx.lineWidth = hr * 0.16; ctx.beginPath(); ctx.moveTo(hx - hr * 0.6, hy - hr * 0.15); ctx.lineTo(hx + hr * 0.75, hy - hr * 0.12); ctx.stroke();
    ctx.fillStyle = '#111'; ctx.beginPath(); ctx.arc(hx + hr * 0.3, hy - hr * 0.1, hr * 0.16, 0, TAU); ctx.fill();
    ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.arc(hx + hr * 0.35, hy - hr * 0.15, hr * 0.05, 0, TAU); ctx.fill();
    ctx.fillStyle = '#2a2a2a'; ctx.beginPath(); ctx.moveTo(hx + hr * 0.9, hy - hr * 0.05); ctx.lineTo(hx + hr * 1.35, hy + hr * 0.05); ctx.lineTo(hx + hr * 0.9, hy + hr * 0.18); ctx.fill();
    ctx.restore();
  }
  F['wood-grain'] = {
    id: 'wood-grain', tracked: true, name: 'Bis-bis', chapter: 'ch2',
    options: ['Til', 'Vinhático', 'Laurel'],
    hint: 'A Madeira firecrest lands on your head. Pick the tree in view for the wood frame.',
    draw(ctx, W, H, t, s) {
      const b = Math.round(Math.min(W, H) * 0.05);
      const tones = { 'Til': ['#2a1a10', '#3d2616'], 'Vinhático': ['#7a3a1c', '#9a5030'], 'Laurel': ['#8a6a3c', '#a8854e'] };
      const [d, l] = tones[s.option] || tones['Laurel'];
      ctx.save();
      ctx.beginPath(); ctx.rect(0, 0, W, H); ctx.roundRect(b, b, W - 2 * b, H - 2 * b, b); ctx.clip('evenodd');
      ctx.fillStyle = l; ctx.fillRect(0, 0, W, H);
      ctx.strokeStyle = d; ctx.lineWidth = Math.max(1.5, b * 0.08);
      for (let i = -4; i < 40; i++) {
        ctx.beginPath();
        for (let x = 0; x <= W; x += 8) {
          const y = i * (H / 34) + Math.sin(x / (W * 0.08) + i * 0.7) * b * 0.4 + Math.sin(x / (W * 0.021) + i) * b * 0.08;
          x ? ctx.lineTo(x, y) : ctx.moveTo(x, y);
        }
        ctx.stroke();
      }
      ctx.restore();
      // the bird: on the head of each face (or wandering along the top when no face)
      const faces = s.faces && s.faces.length ? s.faces : [null];
      faces.forEach((f, i) => {
        const size = f ? f.w * 0.4 : W * 0.1;
        const walk = Math.sin(t / 2200 + i * 2) * (f ? f.w * 0.18 : W * 0.3);
        const facing = Math.cos(t / 2200 + i * 2) >= 0 ? 1 : -1;
        let x = W / 2 + walk, y = H * 0.2;
        if (f) { const up = f.h * 0.28; x = f.cx + Math.sin(f.angle) * up + Math.cos(f.angle) * walk; y = f.cy - Math.cos(f.angle) * up + Math.sin(f.angle) * walk; }
        firecrest(ctx, x, y, size, t + i * 500, facing);
        if (Math.sin(t / 1700 + i) > 0.75) { // "bis-bis" call
          ctx.font = `700 ${Math.round(size * 0.45)}px Raleway, sans-serif`; ctx.textAlign = 'center';
          ctx.fillStyle = 'rgba(20,12,6,.75)'; const tw = ctx.measureText('bis-bis!').width + size * 0.4;
          ctx.beginPath(); ctx.roundRect(x + size * 0.6, y - size * 1.5, tw, size * 0.7, size * 0.3); ctx.fill();
          ctx.fillStyle = '#fff6e0'; ctx.fillText('bis-bis!', x + size * 0.6 + tw / 2, y - size * 1.0);
        }
      });
      // plaque
      const facts = { 'Til': 'til heartwood turns black after ~40 years', 'Vinhático': 'vinhático was exported as “Madeira mahogany”', 'Laurel': 'laurel berries once lit rural homes' };
      const pw = W * 0.8, ph = H * 0.085, px = (W - pw) / 2, py = H - b - ph - H * 0.015;
      ctx.fillStyle = 'rgba(20,12,6,.82)'; ctx.beginPath(); ctx.roundRect(px, py, pw, ph, ph * 0.2); ctx.fill();
      ctx.strokeStyle = '#f0a43a'; ctx.lineWidth = 2; ctx.stroke();
      ctx.textAlign = 'center'; ctx.fillStyle = '#fff6e0';
      ctx.font = `800 ${Math.round(ph * 0.34)}px 'Young Serif', Georgia, serif`; ctx.fillText('Madeira firecrest · bis-bis', W / 2, py + ph * 0.45);
      ctx.fillStyle = '#f0c27a'; ctx.font = `600 ${Math.round(ph * 0.2)}px Raleway, sans-serif`; ctx.fillText(`Endemic. In a ${s.option || 'laurel'} frame: ${facts[s.option] || facts.Laurel}`, W / 2, py + ph * 0.78, pw * 0.94);
      ctx.fillStyle = '#fff6e0'; ctx.font = `600 ${Math.round(b * 0.5)}px Raleway, sans-serif`;
      ctx.fillText('Madeira Mahogany · Laurel & Lava · Chapter 2', W / 2, b * 0.75);
    }
  };

  const mistLayer = document.createElement('canvas');
  function mist(L, W, H, t) {
    for (let i = 0; i < 9; i++) {
      const x = ((i * 0.23 + t / 40000 * (1 + i % 3)) % 1.4 - 0.2) * W;
      const y = H * (0.25 + (i % 4) * 0.17) + Math.sin(t / 3000 + i) * H * 0.03;
      const r = W * (0.35 + (i % 3) * 0.12);
      const g = L.createRadialGradient(x, y, 0, x, y, r);
      g.addColorStop(0, 'rgba(235,240,232,.55)'); g.addColorStop(1, 'rgba(235,240,232,0)');
      L.fillStyle = g; L.fillRect(0, 0, W, H);
    }
  }
  function laurelTree(L, x, base, h, flip) {
    L.save(); L.translate(x, base); L.scale(flip, 1);
    L.fillStyle = 'rgba(18,40,24,.35)';
    L.fillRect(-h * 0.03, -h * 0.55, h * 0.06, h * 0.55);
    for (const [cx, cy, r] of [[0, -0.7, 0.28], [-0.2, -0.55, 0.22], [0.22, -0.58, 0.24], [0.05, -0.92, 0.2]]) { L.beginPath(); L.arc(cx * h, cy * h, r * h, 0, TAU); L.fill(); }
    L.restore();
  }
  F['valley'] = {
    id: 'valley', tracked: true, name: 'Laurel mist', chapter: 'ch3', needsMask: true,
    hint: 'You are at the viewpoint: the misty laurel valley down to the Atlantic appears behind you.',
    draw(ctx, W, H, t, s) {
      mistLayer.width = W; mistLayer.height = H;
      const L = mistLayer.getContext('2d');
      const bg = assets.valley;
      if (bg) { // Blender render of a misty laurel valley, slowly drifting (Ken Burns)
        const k = Math.max(W / bg.naturalWidth, H / bg.naturalHeight) * 1.08;
        const w = bg.naturalWidth * k, h = bg.naturalHeight * k;
        const dx = (W - w) / 2 + Math.sin(t / 7000) * (w - W) * 0.45, dy = (H - h) / 2 + Math.cos(t / 9000) * (h - H) * 0.3;
        L.drawImage(bg, dx, dy, w, h);
        L.globalAlpha = 0.45; mist(L, W, H, t); L.globalAlpha = 1;
      } else {
        L.fillStyle = 'rgba(200,214,200,.35)'; L.fillRect(0, 0, W, H);       // general haze
        laurelTree(L, W * 0.08, H * 0.95, H * 0.75, 1);
        laurelTree(L, W * 0.95, H * 0.98, H * 0.85, -1);
        mist(L, W, H, t);
      }
      if (s.mask) { L.globalCompositeOperation = 'destination-out'; L.drawImage(s.mask, 0, 0, W, H); }
      else { // no segmentation yet: keep the centre clear
        L.globalCompositeOperation = 'destination-out';
        const g = L.createRadialGradient(W / 2, H * 0.45, W * 0.15, W / 2, H * 0.45, W * 0.55);
        g.addColorStop(0, 'rgba(0,0,0,1)'); g.addColorStop(1, 'rgba(0,0,0,0)'); L.fillStyle = g; L.fillRect(0, 0, W, H);
      }
      ctx.drawImage(mistLayer, 0, 0);
      // soft cool grade
      if (!bg) { ctx.save(); ctx.globalCompositeOperation = 'soft-light'; ctx.fillStyle = 'rgba(150,190,170,.35)'; ctx.fillRect(0, 0, W, H); ctx.restore(); }
      // a thin line of the valley down to the sea, low in the frame (only without the valley backdrop)
      if (!bg) {
      ctx.save(); ctx.setLineDash([W * 0.02, W * 0.015]); ctx.lineDashOffset = -t / 40;
      ctx.strokeStyle = 'rgba(240,164,58,.9)'; ctx.lineWidth = Math.max(3, W * 0.006);
      ctx.beginPath(); ctx.moveTo(W * 0.05, H * 0.8); ctx.bezierCurveTo(W * 0.35, H * 0.78, W * 0.6, H * 0.86, W * 0.95, H * 0.84); ctx.stroke(); ctx.restore();
      ctx.fillStyle = '#fff6e0'; ctx.font = `600 ${Math.round(W * 0.026)}px Raleway, sans-serif`;
      ctx.textAlign = 'left'; ctx.fillText('Chão dos Louros', W * 0.05, H * 0.785);
      ctx.textAlign = 'right'; ctx.fillText('São Vicente · Atlantic', W * 0.95, H * 0.825);
      }
      caption(ctx, W, H, 'Where the Pilgrims Rest', 'Laurel & Lava · Chapter 3 · São Vicente valley');
    }
  };

  const layer = document.createElement('canvas'), aura = document.createElement('canvas');
  function lavaScene(ctx, W, H, t, s, big) {
    ctx.save(); ctx.globalCompositeOperation = 'screen';
    for (let i = 0; i < 5; i++) {
      const x = W * (0.1 + i * 0.2) + Math.sin(t / 900 + i * 2) * W * 0.06;
      const y = H * ((big ? 0.9 : 0.98) - 0.08 * Math.abs(Math.sin(t / 1300 + i)));
      const r = W * ((big ? 0.55 : 0.35) + 0.08 * Math.sin(t / 700 + i));
      const g = ctx.createRadialGradient(x, y, 0, x, y, r);
      g.addColorStop(0, 'rgba(255,120,30,.9)'); g.addColorStop(0.5, 'rgba(212,71,31,.4)'); g.addColorStop(1, 'rgba(120,10,0,0)');
      ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
    }
    ctx.restore();
    // flowing lava cracks
    ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.lineCap = 'round';
    for (let i = 0; i < 7; i++) {
      const x0 = W * (i / 6), ph = t / 1500 + i;
      ctx.strokeStyle = `rgba(255,${110 + 40 * Math.sin(ph * 3)},30,.55)`; ctx.lineWidth = W * 0.008;
      ctx.beginPath(); ctx.moveTo(x0, H);
      for (let k = 1; k <= 6; k++) ctx.lineTo(x0 + Math.sin(ph + k) * W * 0.05, H - k * H * 0.07);
      ctx.stroke();
    }
    ctx.restore();
    ctx.fillStyle = 'rgba(25,18,16,.85)';
    ctx.beginPath(); ctx.moveTo(0, H);
    for (let x = 0; x <= W; x += W / 18) ctx.lineTo(x, H * 0.93 + Math.sin(x * 0.05) * H * 0.012 + (x / W * 7 % 1) * H * 0.02);
    ctx.lineTo(W, H); ctx.fill();
    particles(ctx, W, H, s, { count: 80, top: 0.1, green: 150 });
  }
  F['lava-glow'] = {
    id: 'lava-glow', tracked: true, name: 'Lava glow', chapter: 'ch4', needsMask: true,
    hint: 'Lava light rises behind you.',
    draw(ctx, W, H, t, s) {
      if (s.mask) {
        // background only: darken, add lava, then cut the person out
        layer.width = W; layer.height = H;
        const L = layer.getContext('2d');
        L.fillStyle = 'rgba(22,4,0,.8)'; L.fillRect(0, 0, W, H);
        lavaScene(L, W, H, t, s, true);
        // molten aura around the silhouette
        aura.width = W; aura.height = H;
        const A = aura.getContext('2d');
        A.filter = `blur(${Math.round(W * 0.03)}px)`; A.drawImage(s.mask, 0, 0, W, H); A.filter = 'none';
        A.globalCompositeOperation = 'source-in';
        A.fillStyle = `rgba(255,${120 + 30 * Math.sin(t / 300)},30,1)`; A.fillRect(0, 0, W, H);
        L.globalCompositeOperation = 'lighter'; L.globalAlpha = 0.9; L.drawImage(aura, 0, 0); L.globalAlpha = 1;
        L.globalCompositeOperation = 'destination-out';
        L.drawImage(s.mask, 0, 0, W, H);
        ctx.drawImage(layer, 0, 0);
        // rim light from the lava below
        ctx.save(); ctx.globalCompositeOperation = 'soft-light';
        const g = ctx.createLinearGradient(0, H, 0, H * 0.3);
        g.addColorStop(0, 'rgba(255,90,20,.8)'); g.addColorStop(1, 'rgba(255,90,20,0)');
        ctx.fillStyle = g; ctx.fillRect(0, 0, W, H); ctx.restore();
      } else {
        ctx.save(); ctx.globalCompositeOperation = 'soft-light'; ctx.fillStyle = 'rgba(255,90,20,.55)'; ctx.fillRect(0, 0, W, H); ctx.restore();
        lavaScene(ctx, W, H, t, s);
      }
      vignette(ctx, W, H, 'rgba(40,5,0,.55)', 0.55);
      caption(ctx, W, H, '890,000 Years of Lava', 'Laurel & Lava · Chapter 4 · São Vicente');
    }
  };

  function skewer(ctx, x0, y0, x1, y1, u, cubes, t) {
    const ang = Math.atan2(y1 - y0, x1 - x0), len = Math.hypot(x1 - x0, y1 - y0);
    ctx.save(); ctx.translate(x0, y0); ctx.rotate(ang);
    ctx.fillStyle = '#9b7b4a'; ctx.fillRect(0, -u * 0.09, len, u * 0.18);
    ctx.fillStyle = '#6e5330'; ctx.fillRect(0, u * 0.02, len, u * 0.05);
    for (let i = 0; i < cubes; i++) {
      const cx = len * (0.9 - i * 0.15); // first cube sits at the tip (x1)
      const mg = ctx.createLinearGradient(0, -u * 0.42, 0, u * 0.42);
      mg.addColorStop(0, '#a35a34'); mg.addColorStop(0.5, i % 2 ? '#6b2e1c' : '#7d3a22'); mg.addColorStop(1, '#3d170c');
      if (assets.beef) {
        ctx.save(); ctx.translate(cx, 0); ctx.rotate((i % 3 - 1) * 0.25);
        ctx.drawImage(assets.beef, -u * 0.72, -u * 0.72, u * 1.45, u * 1.45); ctx.restore();
        leaf(ctx, cx - u * 0.6, 0, u * 0.9, -Math.PI / 2 + (i % 2 ? 0.4 : -0.4), '#3f7a3a');
        continue;
      }
      ctx.fillStyle = mg; ctx.shadowColor = 'rgba(0,0,0,.4)'; ctx.shadowBlur = u * 0.3;
      ctx.beginPath(); ctx.roundRect(cx - u * 0.45, -u * 0.42, u * 0.9, u * 0.84, u * 0.22); ctx.fill(); ctx.shadowColor = 'transparent';
      ctx.strokeStyle = 'rgba(25,8,2,.7)'; ctx.lineWidth = u * 0.07;
      for (let k = -1; k <= 1; k++) { ctx.beginPath(); ctx.moveTo(cx - u * 0.38 + k * u * 0.25, -u * 0.35); ctx.lineTo(cx - u * 0.1 + k * u * 0.25, u * 0.35); ctx.stroke(); }
      ctx.fillStyle = 'rgba(255,240,220,.9)'; ctx.beginPath(); ctx.arc(cx + u * 0.18, -u * 0.12, u * 0.06, 0, TAU); ctx.fill();
      leaf(ctx, cx - u * 0.55, 0, u * 0.9, -Math.PI / 2 + (i % 2 ? 0.4 : -0.4), '#3f7a3a');
    }
    // steam
    ctx.strokeStyle = 'rgba(255,255,255,.35)'; ctx.lineWidth = u * 0.06; ctx.lineCap = 'round';
    for (let k = 0; k < 3; k++) {
      const sx = len * (0.6 + k * 0.12), ph = t / 400 + k;
      ctx.beginPath(); ctx.moveTo(sx, -u * 0.5);
      ctx.quadraticCurveTo(sx + Math.sin(ph) * u * 0.4, -u * 1.0, sx + Math.sin(ph + 1) * u * 0.2, -u * 1.5); ctx.stroke();
    }
    ctx.restore();
  }
  F['ember-skewer'] = {
    id: 'ember-skewer', tracked: true, name: 'Laurel skewer', chapter: 'ch5',
    hint: 'Open your mouth to take a bite of the espetada!',
    draw(ctx, W, H, t, s) {
      ctx.save(); ctx.globalCompositeOperation = 'soft-light'; ctx.fillStyle = 'rgba(255,150,60,.35)'; ctx.fillRect(0, 0, W, H); ctx.restore();
      particles(ctx, W, H, s, { count: 55, top: 0.25, green: 170 });
      const g = s.game || (s.game = { cubes: 5, bites: 0, open: false, crumbs: [], doneAt: 0 });
      const f = s.face;
      if (f) {
        // tip of the skewer just beside the mouth, stick reaching out to the side
        const side = f.mouth.x < W / 2 ? 1 : -1, a = f.angle + (side > 0 ? -0.15 : Math.PI + 0.15);
        const u = f.w * 0.2, L = f.w * 1.6;
        const tx = f.mouth.x + Math.cos(a) * f.w * 0.18, ty = f.mouth.y + Math.sin(a) * f.w * 0.18;
        // bite: mouth goes from closed to open
        const open = f.mouthOpen > 0.09;
        if (open && !g.open && g.cubes > 0) {
          g.cubes--; g.bites++;
          for (let i = 0; i < 14; i++) g.crumbs.push({ x: f.mouth.x, y: f.mouth.y, vx: (Math.random() - 0.5) * 8, vy: -Math.random() * 6, life: 1 });
          if (!g.cubes) g.doneAt = t;
        }
        g.open = open;
        skewer(ctx, tx + Math.cos(a) * L, ty + Math.sin(a) * L, tx, ty, u, g.cubes, t);
      } else {
        skewer(ctx, W * -0.02, H * 0.82, W * 1.02, H * 0.64, W * 0.06, g.cubes, t);
      }
      // crumbs
      ctx.fillStyle = '#7d3a22';
      g.crumbs = g.crumbs.filter((c) => (c.life -= 0.03) > 0);
      for (const c of g.crumbs) { c.x += c.vx; c.y += c.vy; c.vy += 0.6; ctx.globalAlpha = c.life; ctx.fillRect(c.x, c.y, 6, 6); }
      ctx.globalAlpha = 1;
      // score
      ctx.fillStyle = 'rgba(20,12,6,.78)'; ctx.beginPath(); ctx.roundRect(W * 0.04, H * 0.04, W * 0.34, H * 0.06, H * 0.02); ctx.fill();
      ctx.fillStyle = '#fff6e0'; ctx.font = `700 ${Math.round(H * 0.028)}px Raleway, sans-serif`; ctx.textAlign = 'left';
      ctx.fillText(`Bites: ${g.bites}`, W * 0.07, H * 0.081);
      if (!g.cubes) {
        ctx.textAlign = 'center'; ctx.font = `800 ${Math.round(W * 0.09)}px 'Young Serif', Georgia, serif`;
        ctx.fillStyle = '#f0a43a'; ctx.fillText('Bom apetite!', W / 2, H * 0.2);
        if (t - g.doneAt > 2500) g.cubes = 5; // a fresh skewer
      }
      vignette(ctx, W, H, 'rgba(30,10,0,.5)', 0.55);
      caption(ctx, W, H, 'The Laurel Table', 'Laurel & Lava · Chapter 5 · São Vicente');
    }
  };

  /* ---------- PR 15 · Between Witches and Toasts ---------- */

  /* Chapter 1 · The Witches' Crossroads: violet midnight behind the visitor,
   * a witch peeking out between the trees and a werewolf shadow on the path.
   * Everything is drawn on a background layer that the person mask cuts out,
   * so the visitor stays in front and recognisable. */
  const witchLayer = document.createElement('canvas');
  function bareTree(L, x, base, h, flip, t) {
    L.save(); L.translate(x, base); L.scale(flip, 1); L.rotate(Math.sin(t / 2600 + x) * 0.01);
    L.strokeStyle = 'rgba(16,6,28,.92)'; L.lineCap = 'round';
    const branch = (len, w, depth) => {
      L.lineWidth = w; L.beginPath(); L.moveTo(0, 0); L.lineTo(0, -len); L.stroke();
      if (depth === 0) return;
      L.save(); L.translate(0, -len);
      for (const a of [-0.55, 0.42]) { L.save(); L.rotate(a + depth * 0.03); branch(len * 0.68, w * 0.62, depth - 1); L.restore(); }
      L.restore();
    };
    branch(h * 0.42, h * 0.05, 5);
    L.restore();
  }
  function witch(L, x, y, size, t) {
    // she leans out from behind a trunk, bobbing and grinning
    const bob = Math.sin(t / 700) * size * 0.05, peek = (Math.sin(t / 2300) + 1) / 2;
    L.save(); L.translate(x - peek * size * 0.35, y + bob); L.rotate(-0.12 - peek * 0.12);
    // cloak
    L.fillStyle = '#1b0d2a';
    L.beginPath(); L.moveTo(-size * 0.55, size * 1.6); L.quadraticCurveTo(-size * 0.5, size * 0.3, 0, size * 0.05);
    L.quadraticCurveTo(size * 0.5, size * 0.3, size * 0.55, size * 1.6); L.closePath(); L.fill();
    // face
    L.fillStyle = '#8fb27a'; L.beginPath(); L.ellipse(0, -size * 0.12, size * 0.26, size * 0.32, 0, 0, TAU); L.fill();
    L.beginPath(); L.moveTo(size * 0.12, -size * 0.12); L.lineTo(size * 0.42, size * 0.02); L.lineTo(size * 0.14, size * 0.04); L.fill(); // nose
    // glowing eyes and grin
    L.fillStyle = '#ffe25a'; L.shadowColor = '#ffe25a'; L.shadowBlur = size * 0.15;
    for (const ex of [-0.1, 0.1]) { L.beginPath(); L.ellipse(ex * size, -size * 0.2, size * 0.05, size * 0.035, 0, 0, TAU); L.fill(); }
    L.shadowBlur = 0;
    L.strokeStyle = '#2a0f1e'; L.lineWidth = size * 0.035;
    L.beginPath(); L.arc(0, -size * 0.02, size * 0.13, 0.2, Math.PI - 0.2); L.stroke();
    // hair
    L.strokeStyle = '#2b1838'; L.lineWidth = size * 0.05;
    for (let i = 0; i < 6; i++) { const s = i < 3 ? -1 : 1, k = i % 3; L.beginPath(); L.moveTo(s * size * 0.2, -size * 0.3); L.quadraticCurveTo(s * size * (0.4 + k * 0.08), size * 0.1, s * size * (0.3 + k * 0.1), size * (0.45 + Math.sin(t / 400 + i) * 0.04)); L.stroke(); }
    // hat: brim and bent cone
    L.fillStyle = '#120820';
    L.beginPath(); L.ellipse(0, -size * 0.38, size * 0.62, size * 0.1, -0.05, 0, TAU); L.fill();
    L.beginPath(); L.moveTo(-size * 0.3, -size * 0.4); L.quadraticCurveTo(-size * 0.05, -size * 1.0, size * 0.45, -size * 1.25 + Math.sin(t / 500) * size * 0.05);
    L.quadraticCurveTo(size * 0.05, -size * 0.85, size * 0.3, -size * 0.4); L.closePath(); L.fill();
    L.fillStyle = '#7b3fb0'; L.fillRect(-size * 0.29, -size * 0.5, size * 0.58, size * 0.07); // hat band
    L.restore();
  }
  function werewolfShadow(L, x, y, size, t) {
    // long shadow slinking along the path, following the visitor
    const step = Math.sin(t / 180);
    L.save(); L.translate(x, y); L.scale(1, 0.8); L.fillStyle = 'rgba(8,0,16,.8)';
    L.beginPath(); L.ellipse(0, 0, size * 0.9, size * 0.32, 0, 0, TAU); L.fill();                    // body
    L.beginPath(); L.ellipse(size * 0.95, -size * 0.2, size * 0.32, size * 0.24, -0.3, 0, TAU); L.fill(); // head
    L.beginPath(); L.moveTo(size * 1.15, -size * 0.25); L.lineTo(size * 1.6, -size * 0.12); L.lineTo(size * 1.15, -size * 0.05); L.fill(); // snout
    for (const ex of [0.85, 1.05]) { L.beginPath(); L.moveTo(size * ex, -size * 0.38); L.lineTo(size * (ex + 0.06), -size * 0.75); L.lineTo(size * (ex + 0.15), -size * 0.38); L.fill(); } // ears
    L.beginPath(); L.moveTo(-size * 0.85, 0); L.quadraticCurveTo(-size * 1.5, -size * 0.5 + step * size * 0.1, -size * 1.7, -size * 0.1); L.quadraticCurveTo(-size * 1.3, size * 0.05, -size * 0.85, size * 0.15); L.fill(); // tail
    for (const [lx, ph] of [[-0.6, 0], [-0.3, 1], [0.4, 0], [0.7, 1]]) { // legs
      const sw = (ph ? step : -step) * size * 0.18;
      L.beginPath(); L.moveTo(size * lx - size * 0.08, 0); L.lineTo(size * lx + sw, size * 0.85); L.lineTo(size * lx + sw + size * 0.14, size * 0.85); L.lineTo(size * lx + size * 0.08, 0); L.fill();
    }
    L.restore();
    // two red eyes glint in the shadow now and then
    if (Math.sin(t / 900) > 0.4) {
      L.save(); L.fillStyle = '#ff3a3a'; L.shadowColor = '#ff2020'; L.shadowBlur = size * 0.2;
      L.beginPath(); L.arc(x + size * 1.0, y - size * 0.2, size * 0.035, 0, TAU); L.arc(x + size * 1.12, y - size * 0.21, size * 0.035, 0, TAU); L.fill(); L.restore();
    }
  }
  function violetMist(L, W, H, t) {
    for (let i = 0; i < 7; i++) {
      const x = ((i * 0.19 + t / (26000 + i * 3000)) % 1.3 - 0.15) * W, y = H * (0.55 + 0.06 * Math.sin(i * 2.1 + t / 3000)), r = W * (0.3 + 0.07 * (i % 3));
      const g = L.createRadialGradient(x, y, 0, x, y, r);
      g.addColorStop(0, 'rgba(170,110,230,.38)'); g.addColorStop(1, 'rgba(170,110,230,0)');
      L.fillStyle = g; L.fillRect(0, 0, W, H);
    }
  }
  F['witches'] = {
    id: 'witches', tracked: true, name: 'Witches’ crossroads', chapter: 'pr-15-h1', needsMask: true,
    hint: 'Look behind you: a witch has joined your walk, and something with red eyes is watching from the trees.',
    draw(ctx, W, H, t, s) {
      // midnight grade over the whole frame (a visual effect: the walk itself is in daylight)
      ctx.save(); ctx.globalCompositeOperation = 'multiply'; ctx.fillStyle = 'rgba(90,70,150,.5)'; ctx.fillRect(0, 0, W, H); ctx.restore(); // moonlit grade on the person too
      witchLayer.width = W; witchLayer.height = H;
      const L = witchLayer.getContext('2d');
      const f = s.face, bg = assets['witches-forest'];
      if (bg) { // Blender render: foggy crossroads under the moon, a witch between the trees, werewolf eyes in the dark
        const k = Math.max(W / bg.naturalWidth, H / bg.naturalHeight) * 1.06;
        const w = bg.naturalWidth * k, h = bg.naturalHeight * k;
        const dx = (W - w) / 2 + Math.sin(t / 8000) * (w - W) * 0.45, dy = (H - h) / 2 + Math.cos(t / 11000) * (h - H) * 0.35;
        L.drawImage(bg, dx, dy, w, h);
        const at = (u, v) => [dx + u * w, dy + v * h];
        // the witch's eyes flicker, the werewolf's eyes blink now and then
        L.save(); L.globalCompositeOperation = 'lighter';
        const glowEye = (u, v, col, a, r) => { const [x, y] = at(u, v); const g = L.createRadialGradient(x, y, 0, x, y, r); g.addColorStop(0, `rgba(${col},${a})`); g.addColorStop(1, `rgba(${col},0)`); L.fillStyle = g; L.fillRect(x - r, y - r, 2 * r, 2 * r); };
        const wa = 0.55 + 0.3 * Math.sin(t / 140) * Math.sin(t / 370);
        glowEye(0.7065, 0.5294, '255,210,80', wa, W * 0.02);
        const blink = (t % 4200) < 160 ? 0 : 0.75 + 0.25 * Math.sin(t / 500);
        glowEye(0.2803, 0.572, '255,40,30', blink, W * 0.014); glowEye(0.2889, 0.572, '255,40,30', blink, W * 0.014);
        L.restore();
        L.save(); L.globalAlpha = 0.5; violetMist(L, W, H, t); L.restore();
      } else {
      // sky: moon and a darker violet top
      const sky = L.createLinearGradient(0, 0, 0, H * 0.6);
      sky.addColorStop(0, 'rgba(20,6,40,.75)'); sky.addColorStop(1, 'rgba(20,6,40,0)');
      L.fillStyle = sky; L.fillRect(0, 0, W, H);
      const mx = W * 0.78, my = H * 0.14, mr = W * 0.07;
      const glow = L.createRadialGradient(mx, my, mr * 0.8, mx, my, mr * 3);
      glow.addColorStop(0, 'rgba(230,220,255,.45)'); glow.addColorStop(1, 'rgba(230,220,255,0)');
      L.fillStyle = glow; L.fillRect(0, 0, W, H);
      L.fillStyle = '#efe9ff'; L.beginPath(); L.arc(mx, my, mr, 0, TAU); L.fill();
      L.fillStyle = 'rgba(180,170,210,.35)'; L.beginPath(); L.arc(mx - mr * 0.3, my + mr * 0.2, mr * 0.18, 0, TAU); L.arc(mx + mr * 0.35, my - mr * 0.25, mr * 0.12, 0, TAU); L.fill();
      // bats crossing the moon
      L.fillStyle = '#12061e';
      for (let i = 0; i < 3; i++) {
        const bx = ((t / (5000 + i * 900) + i * 0.33) % 1.2 - 0.1) * W, by = H * (0.08 + i * 0.05) + Math.sin(t / 300 + i) * H * 0.01, bs = W * 0.02, f = Math.sin(t / 70 + i) * 0.6;
        L.beginPath(); L.moveTo(bx, by); L.quadraticCurveTo(bx - bs, by - bs * f, bx - bs * 1.6, by); L.quadraticCurveTo(bx - bs * 0.8, by + bs * 0.2, bx, by + bs * 0.3);
        L.quadraticCurveTo(bx + bs * 0.8, by + bs * 0.2, bx + bs * 1.6, by); L.quadraticCurveTo(bx + bs, by - bs * f, bx, by); L.fill();
      }
      // trees on both sides of the crossroads
      bareTree(L, W * 0.1, H * 1.02, H * 0.95, 1, t);
      bareTree(L, W * 0.92, H * 1.02, H * 0.85, -1, t);
      // the witch peeks out from behind the right-hand tree, beside the visitor's head
      const wx = f ? Math.min(W * 0.86, f.cx + f.w * 1.25) : W * 0.8, wy = f ? Math.max(H * 0.3, f.cy + f.h * 0.15) : H * 0.42;
      witch(L, wx, wy, f ? f.w * 0.7 : W * 0.15, t);
      // path and werewolf shadow along it
      const pg = L.createLinearGradient(0, H * 0.82, 0, H);
      pg.addColorStop(0, 'rgba(40,20,60,0)'); pg.addColorStop(1, 'rgba(40,20,60,.6)');
      L.fillStyle = pg; L.fillRect(0, H * 0.82, W, H * 0.18);
      const wolfX = W * (0.13 + 0.03 * Math.sin(t / 4000));
      violetMist(L, W, H, t);
      werewolfShadow(L, wolfX, H * 0.7, W * 0.1, t);
      }
      // keep the visitor in front: cut the person out of the background layer
      if (s.mask) { L.globalCompositeOperation = 'destination-out'; L.drawImage(s.mask, 0, 0, W, H); }
      else if (f) { // no segmentation yet: clear an oval around the face
        L.globalCompositeOperation = 'destination-out';
        const g = L.createRadialGradient(f.cx, f.cy + f.h * 0.6, f.w * 0.5, f.cx, f.cy + f.h * 0.6, f.w * 1.3);
        g.addColorStop(0, 'rgba(0,0,0,1)'); g.addColorStop(1, 'rgba(0,0,0,0)'); L.fillStyle = g; L.fillRect(0, 0, W, H);
      }
      ctx.drawImage(witchLayer, 0, 0);
      // a little mist in front of everything, and violet sparks
      ctx.save(); ctx.globalAlpha = 0.35; violetMist(ctx, W, H * 1.25, t * 1.3); ctx.restore();
      if (!bg) {
      ctx.save(); ctx.globalCompositeOperation = 'lighter';
      for (let i = 0; i < 18; i++) {
        const px = ((i * 0.137 + t / 9000) % 1) * W, py = H * (0.95 - ((i * 0.071 + t / 6000) % 0.7)), a = 0.4 + 0.4 * Math.sin(t / 200 + i);
        ctx.fillStyle = `rgba(200,140,255,${a})`; ctx.beginPath(); ctx.arc(px, py, W * 0.004, 0, TAU); ctx.fill();
      }
      ctx.restore();
      }
      vignette(ctx, W, H, 'rgba(15,0,30,.75)', 0.5);
      caption(ctx, W, H, 'The Witches’ Crossroads', 'Between Witches and Toasts · Chapter 1 · Ribeira da Janela');
    }
  };

  /* Chapter 2 · The Toast of Bacchus: a crown of vine leaves and grapes on every
   * face, a golden drape over the shoulders and a glass of wine (or grape juice:
   * same filter) that the visitor drags. Raise the glass to your mouth: toast. */
  function vineLeaf(ctx, x, y, size, ang, col) {
    ctx.save(); ctx.translate(x, y); ctx.rotate(ang);
    const g = ctx.createLinearGradient(0, -size, 0, size);
    g.addColorStop(0, '#7fb04a'); g.addColorStop(0.5, col); g.addColorStop(1, '#2f5a1f');
    ctx.fillStyle = g; ctx.shadowColor = 'rgba(0,0,0,.35)'; ctx.shadowBlur = size * 0.2;
    ctx.beginPath(); ctx.moveTo(0, size * 0.1); // five-lobed grape leaf
    for (let i = 0; i <= 5; i++) {
      const a = -Math.PI / 2 + (i - 2.5) * 0.62, r = size * (i === 0 || i === 5 ? 0.55 : i === 2 || i === 3 ? 1 : 0.8);
      const a2 = a + 0.31, r2 = size * 0.45;
      ctx.lineTo(Math.cos(a) * r, Math.sin(a) * r);
      if (i < 5) ctx.lineTo(Math.cos(a2) * r2, Math.sin(a2) * r2);
    }
    ctx.closePath(); ctx.fill(); ctx.shadowColor = 'transparent';
    ctx.strokeStyle = 'rgba(220,240,180,.45)'; ctx.lineWidth = Math.max(1, size * 0.05);
    for (const a of [-1.2, -0.6, 0, 0.6, 1.2]) { ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(Math.sin(a) * size * 0.7, -Math.cos(a) * size * 0.7); ctx.stroke(); }
    ctx.restore();
  }
  function grapes(ctx, x, y, size, t, ph) {
    const sway = Math.sin(t / 800 + ph) * 0.12;
    ctx.save(); ctx.translate(x, y); ctx.rotate(sway);
    ctx.strokeStyle = '#5a3d1e'; ctx.lineWidth = size * 0.08; ctx.beginPath(); ctx.moveTo(0, -size * 0.2); ctx.lineTo(0, size * 0.1); ctx.stroke();
    const rows = [3, 3, 2, 2, 1], r = size * 0.17;
    rows.forEach((n, j) => {
      for (let i = 0; i < n; i++) {
        const gx = (i - (n - 1) / 2) * r * 1.8, gy = size * 0.2 + j * r * 1.55;
        const g = ctx.createRadialGradient(gx - r * 0.35, gy - r * 0.35, r * 0.1, gx, gy, r);
        g.addColorStop(0, '#b38bd6'); g.addColorStop(0.5, '#5b2a7a'); g.addColorStop(1, '#2a0f3c');
        ctx.fillStyle = g; ctx.beginPath(); ctx.arc(gx, gy, r, 0, TAU); ctx.fill();
      }
    });
    ctx.restore();
  }
  function vineCrown(ctx, f, scale, t) {
    const rx = f.w * 0.62 * scale, ry = rx * 0.26;
    ctx.save(); ctx.translate(f.cx, f.cy); ctx.rotate(f.angle);
    const greens = ['#4f8a2e', '#3f7a26', '#5e9a38'];
    for (let i = 0; i < 9; i++) { // back leaves above the head
      const u = -0.9 + (i / 8) * 1.8;
      vineLeaf(ctx, rx * u, -ry * Math.sqrt(1 - u * u) - rx * 0.08, rx * 0.26, u * 0.9 + Math.sin(t / 700 + i) * 0.05, greens[i % 3]);
    }
    ctx.strokeStyle = '#6b4a22'; ctx.lineWidth = Math.max(2, rx * 0.05);
    ctx.beginPath(); ctx.ellipse(0, 0, rx, ry, 0, 0.1, Math.PI - 0.1); ctx.stroke(); // vine band
    // tendrils
    ctx.lineWidth = Math.max(1, rx * 0.015);
    for (const sx of [-1, 1]) { ctx.beginPath(); ctx.moveTo(sx * rx * 0.9, ry * 0.3); for (let k = 0; k < 20; k++) { const a = k * 0.6; ctx.lineTo(sx * (rx * 0.95 + Math.cos(a) * rx * 0.04 * (1 - k / 20) + k * rx * 0.01), ry * 0.3 + k * rx * 0.012 + Math.sin(a) * rx * 0.04 * (1 - k / 20)); } ctx.stroke(); }
    for (let i = 0; i < 7; i++) { // front leaves
      const u = -0.85 + (i / 6) * 1.7;
      vineLeaf(ctx, rx * u, ry * Math.sqrt(1 - u * u) - rx * 0.04, rx * 0.22, u * 1.1 + Math.sin(t / 650 + i * 2) * 0.05, greens[(i + 1) % 3]);
    }
    // bunches of grapes hanging at the temples
    grapes(ctx, -rx * 0.92, ry * 0.4, rx * 0.4, t, 0);
    grapes(ctx, rx * 0.92, ry * 0.4, rx * 0.4, t, 1.7);
    ctx.restore();
  }
  function goldenDrape(ctx, f, W, H, t) {
    // a gold cloth over one shoulder, from below the chin to the bottom of the frame
    const sw = f.w * 1.6, top = f.chin.y + f.h * 0.35, cx = f.chin.x;
    if (top > H) return;
    const cloth = assets['gold-cloth'];
    const g = cloth ? ctx.createPattern(cloth, 'repeat') : ctx.createLinearGradient(cx - sw, 0, cx + sw, 0);
    if (cloth) { const k = f.w * 1.4 / cloth.naturalWidth; g.setTransform(new DOMMatrix().translate(cx, top).rotate(-8).scale(k)); }
    else {
    g.addColorStop(0, 'rgba(150,100,20,.9)'); g.addColorStop(0.3, 'rgba(240,195,80,.92)'); g.addColorStop(0.5, 'rgba(255,230,140,.95)');
    g.addColorStop(0.7, 'rgba(220,170,60,.92)'); g.addColorStop(1, 'rgba(130,85,15,.9)');
    }
    ctx.save(); ctx.fillStyle = g;
    ctx.beginPath(); ctx.moveTo(cx - sw, H);
    ctx.quadraticCurveTo(cx - sw * 0.9, top + f.h * 0.15, cx - sw * 0.35, top);
    ctx.quadraticCurveTo(cx, top + f.h * 0.5, cx + sw * 0.55, top - f.h * 0.05); // diagonal over the chest
    ctx.quadraticCurveTo(cx + sw * 0.95, top + f.h * 0.2, cx + sw * 0.9, H);
    ctx.closePath(); ctx.fill();
    // folds (the Blender cloth texture already has them)
    if (!cloth) ctx.strokeStyle = 'rgba(120,70,10,.45)'; ctx.lineWidth = Math.max(2, f.w * 0.03);
    for (let i = 0; i < (cloth ? 0 : 5); i++) {
      const x0 = cx - sw * 0.6 + i * sw * 0.3, wv = Math.sin(t / 900 + i) * f.w * 0.03;
      ctx.beginPath(); ctx.moveTo(x0, top + f.h * (0.25 + i * 0.05)); ctx.quadraticCurveTo(x0 + wv + sw * 0.1, (top + H) / 2, x0 + sw * 0.05, H); ctx.stroke();
    }
    // brooch on the shoulder
    const bx = cx + sw * 0.55, by = top - f.h * 0.02;
    const bg = ctx.createRadialGradient(bx, by, 0, bx, by, f.w * 0.09);
    bg.addColorStop(0, '#fff4c0'); bg.addColorStop(0.6, '#d9a336'); bg.addColorStop(1, '#7a4f10');
    ctx.fillStyle = bg; ctx.beginPath(); ctx.arc(bx, by, f.w * 0.09, 0, TAU); ctx.fill();
    if (!cloth) grapes(ctx, bx, by - f.w * 0.02, f.w * 0.12, t, 3);
    ctx.restore();
  }
  function wineGlass(ctx, x, y, size, t, tilt) {
    ctx.save(); ctx.translate(x, y); ctx.rotate(tilt);
    // stem and foot
    ctx.strokeStyle = 'rgba(235,240,255,.85)'; ctx.lineWidth = size * 0.06;
    ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(0, size * 0.75); ctx.stroke();
    ctx.fillStyle = 'rgba(235,240,255,.7)'; ctx.beginPath(); ctx.ellipse(0, size * 0.78, size * 0.32, size * 0.07, 0, 0, TAU); ctx.fill();
    // bowl with wine; the surface stays level when the glass tilts
    ctx.beginPath(); ctx.moveTo(-size * 0.38, -size * 0.75); ctx.quadraticCurveTo(-size * 0.42, 0, 0, 0); ctx.quadraticCurveTo(size * 0.42, 0, size * 0.38, -size * 0.75); ctx.closePath();
    ctx.save(); ctx.clip();
    ctx.rotate(-tilt);
    const wg = ctx.createLinearGradient(0, -size * 0.4, 0, size * 0.1);
    wg.addColorStop(0, '#a3203a'); wg.addColorStop(1, '#4a0716');
    ctx.fillStyle = wg; ctx.fillRect(-size, -size * 0.35 + Math.sin(t / 300) * size * 0.02, size * 2, size * 1.5);
    ctx.restore();
    ctx.strokeStyle = 'rgba(245,248,255,.9)'; ctx.lineWidth = size * 0.035; ctx.stroke();
    ctx.strokeStyle = 'rgba(255,255,255,.6)'; ctx.lineWidth = size * 0.04; // highlight
    ctx.beginPath(); ctx.moveTo(-size * 0.26, -size * 0.65); ctx.quadraticCurveTo(-size * 0.3, -size * 0.2, -size * 0.12, -size * 0.08); ctx.stroke();
    ctx.restore();
  }
  F['bacchus'] = {
    id: 'bacchus', tracked: true, name: 'Toast of Bacchus', chapter: 'pr-15-h2', draggable: true, lamp: true,
    hint: 'A crown of vines and grapes for everyone in the frame. Drag the glass up to your mouth to make a toast: Saúde!',
    draw(ctx, W, H, t, s) {
      // warm tasca light
      ctx.save(); ctx.globalCompositeOperation = 'soft-light'; ctx.fillStyle = 'rgba(255,175,80,.45)'; ctx.fillRect(0, 0, W, H); ctx.restore();
      vignette(ctx, W, H, 'rgba(45,10,25,.65)');
      const faces = s.faces && s.faces.length ? s.faces : [];
      // (the gold drape was removed: it looked fake on real bodies)
      if (faces.length) for (const f of faces) { if (!drawAsset(ctx, 'vine-crown', f, { width: 1.72 * s.scale, anchorY: 0.62, dy: -0.01 })) vineCrown(ctx, f, s.scale, t); }
      else { const h = headAnchor(s, W, H, null); vineCrown(ctx, { cx: h.x, cy: h.y, w: h.rx / 0.62, angle: 0 }, 1, t); }
      // the glass lives in s.lamp (the draggable object slot shared with the Laurel lamp)
      const gp = s.lamp || (s.lamp = { x: 0.78, y: 0.78 }), gx = gp.x * W, gy = gp.y * H, gs = W * 0.11;
      const g = s.toast || (s.toast = { at: -1e9, near: false, sparks: [] });
      const f = s.face;
      const near = !!f && Math.hypot(gx - f.mouth.x, gy - gs * 0.6 - f.mouth.y) < f.w * 0.75;
      if (near && !g.near && t - g.at > 2500) { // a new toast
        g.at = t;
        for (let i = 0; i < 60; i++) g.sparks.push({ x: gx, y: gy - gs * 0.7, vx: (Math.random() - 0.5) * W * 0.012, vy: -Math.random() * H * 0.014, life: 1, r: W * (0.004 + Math.random() * 0.006), c: Math.random() < 0.5 });
      }
      g.near = near;
      const since = t - g.at, toasting = since < 2200;
      const tilt = toasting ? -0.5 * Math.sin(Math.min(1, since / 400) * Math.PI / 2) : Math.sin(t / 900) * 0.05;
      if (assets['wine-glass']) { // Blender render; the bottom of the bowl sits at 51 % of the image height
        const im = assets['wine-glass'], h = gs * 1.6, w = h * im.naturalWidth / im.naturalHeight;
        ctx.save(); ctx.translate(gx, gy); ctx.rotate(tilt); ctx.shadowColor = 'rgba(0,0,0,.35)'; ctx.shadowBlur = gs * 0.15;
        ctx.drawImage(im, -w / 2, -h * 0.51, w, h); ctx.restore();
      } else wineGlass(ctx, gx, gy, gs, t, tilt);
      // golden sparks and flying grapes after the toast
      ctx.save(); ctx.globalCompositeOperation = 'lighter';
      g.sparks = g.sparks.filter((p) => p.life > 0);
      for (const p of g.sparks) {
        p.x += p.vx; p.y += p.vy; p.vy += H * 0.0005; p.life -= 0.014;
        ctx.fillStyle = p.c ? `rgba(255,215,90,${p.life})` : `rgba(190,120,230,${p.life})`;
        ctx.beginPath(); ctx.arc(p.x, p.y, p.r, 0, TAU); ctx.fill();
      }
      ctx.restore();
      if (toasting) {
        const k = Math.min(1, since / 300), fade = since > 1700 ? 1 - (since - 1700) / 500 : 1;
        ctx.save(); ctx.globalAlpha = Math.max(0, fade); ctx.textAlign = 'center';
        ctx.font = `800 ${Math.round(W * 0.1 * (0.7 + 0.3 * k))}px 'Young Serif', Georgia, serif`;
        ctx.fillStyle = '#ffd36a'; ctx.shadowColor = 'rgba(120,40,0,.7)'; ctx.shadowBlur = W * 0.02;
        ctx.fillText('Saúde!', W / 2, H * 0.17); ctx.restore();
        // vine light flashes around every crowned head
        for (const f2 of faces) {
          ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.globalAlpha = 0.3 * fade * (1 - since / 2200);
          const hg = ctx.createRadialGradient(f2.cx, f2.cy, f2.w * 0.2, f2.cx, f2.cy, f2.w * 1.2);
          hg.addColorStop(0, 'rgba(255,220,120,.9)'); hg.addColorStop(1, 'rgba(255,220,120,0)');
          ctx.fillStyle = hg; ctx.fillRect(f2.cx - f2.w * 1.3, f2.cy - f2.w * 1.3, f2.w * 2.6, f2.w * 2.6); ctx.restore();
        }
      }
      caption(ctx, W, H, 'The Toast of Bacchus', 'Between Witches and Toasts · Chapter 2 · Ribeira da Janela');
    }
  };

  /* ==================================================================
     From Cliff to Glass (Vereda do Larano) and The Other Island (Porto Santo).
     Shared helpers: real photos of the places as backdrops (lazy, from img/trails/),
     feathered person mask, light wrap, ambient light matching for the props, film grain.
     ================================================================== */
  const lazyImgs = {};
  function lazyImg(id, src) { // loads the first time a filter asks for it; null until ready or if it fails
    let e = lazyImgs[id];
    if (!e) { e = lazyImgs[id] = { im: null }; const im = new Image(); im.onload = () => { e.im = im; }; im.src = src; }
    return e.im;
  }
  const fxLayers = {};
  function fxLayer(id, W, H) {
    const c = fxLayers[id] || (fxLayers[id] = document.createElement('canvas'));
    if (c.width !== W || c.height !== H) { c.width = W; c.height = H; }
    const x = c.getContext('2d', id === 'amb' ? { willReadFrequently: true } : undefined);
    x.setTransform(1, 0, 0, 1, 0, 0); x.globalCompositeOperation = 'source-over'; x.globalAlpha = 1; x.filter = 'none'; x.shadowColor = 'transparent';
    x.clearRect(0, 0, W, H); return x;
  }
  /* Average colour and brightness of the camera frame (call before drawing anything), twice a second. */
  function ambient(ctx, t, s) {
    const a = s.amb || (s.amb = { at: -1e9, r: 150, g: 150, b: 150, l: 0.6 });
    if (t - a.at > 500) {
      a.at = t;
      try {
        const x = fxLayer('amb', 8, 8); x.drawImage(ctx.canvas, 0, 0, 8, 8);
        const d = x.getImageData(0, 0, 8, 8).data; let r = 0, g = 0, b = 0;
        for (let i = 0; i < d.length; i += 4) { r += d[i]; g += d[i + 1]; b += d[i + 2]; }
        const n = d.length / 4; a.r = a.r * 0.5 + r / n * 0.5; a.g = a.g * 0.5 + g / n * 0.5; a.b = a.b * 0.5 + b / n * 0.5;
        a.l = (0.3 * a.r + 0.59 * a.g + 0.11 * a.b) / 255;
      } catch { /* tainted canvas: keep the last value */ }
    }
    return a;
  }
  /* Grade a layer of inserted art to the scene light, then composite it with a soft contact shadow. */
  function placeProps(ctx, P, a, shadow = 0.45) {
    P.globalCompositeOperation = 'source-atop';
    P.fillStyle = `rgba(${a.r | 0},${a.g | 0},${a.b | 0},.16)`; P.fillRect(0, 0, P.canvas.width, P.canvas.height);
    if (a.l < 0.5) { P.fillStyle = `rgba(0,0,0,${(0.5 - a.l) * 0.9})`; P.fillRect(0, 0, P.canvas.width, P.canvas.height); }
    P.globalCompositeOperation = 'source-over';
    ctx.save(); ctx.shadowColor = `rgba(0,0,0,${shadow})`; ctx.shadowBlur = P.canvas.width * 0.022; ctx.shadowOffsetY = P.canvas.width * 0.012;
    ctx.drawImage(P.canvas, 0, 0); ctx.restore();
  }
  function cutPerson(L, s, W, H, feather = 5) { // keeps the person in front, with a soft edge
    L.save(); L.globalCompositeOperation = 'destination-out';
    if (s.mask) { L.filter = `blur(${feather}px)`; L.drawImage(s.mask, 0, 0, W, H); L.filter = 'none'; L.globalAlpha = 0.85; L.drawImage(s.mask, 0, 0, W, H); }
    else { const g = L.createRadialGradient(W / 2, H * 0.5, W * 0.16, W / 2, H * 0.5, W * 0.5); g.addColorStop(0, 'rgba(0,0,0,1)'); g.addColorStop(1, 'rgba(0,0,0,0)'); L.fillStyle = g; L.fillRect(0, 0, W, H); }
    L.restore();
  }
  function lightWrap(ctx, bg, s, W, H) { // a little of the backdrop's light spills onto the person's edge
    if (!s.mask) return;
    const w = Math.round(W / 3), h = Math.round(H / 3), x = fxLayer('wrap', w, h);
    x.filter = 'blur(7px)'; x.drawImage(bg, 0, 0, w, h); x.filter = 'none';
    x.globalCompositeOperation = 'destination-in'; x.drawImage(s.mask, 0, 0, w, h);
    ctx.save(); ctx.globalCompositeOperation = 'screen'; ctx.globalAlpha = 0.22; ctx.drawImage(x.canvas, 0, 0, W, H); ctx.restore();
  }
  let grainTile = null;
  function grain(ctx, W, H) {
    if (!grainTile) { grainTile = document.createElement('canvas'); grainTile.width = grainTile.height = 128; const g = grainTile.getContext('2d'), d = g.createImageData(128, 128);
      for (let i = 0; i < d.data.length; i += 4) { const v = 96 + Math.random() * 64; d.data[i] = d.data[i + 1] = d.data[i + 2] = v; d.data[i + 3] = 255; } g.putImageData(d, 0, 0); }
    ctx.save(); ctx.globalCompositeOperation = 'overlay'; ctx.globalAlpha = 0.1;
    const ox = (Math.random() * 128) | 0, oy = (Math.random() * 128) | 0;
    for (let y = -oy; y < H; y += 128) for (let x = -ox; x < W; x += 128) ctx.drawImage(grainTile, x, y);
    ctx.restore();
  }
  function coverDraw(L, im, W, H, zoom, px, py) {
    const k = Math.max(W / im.naturalWidth, H / im.naturalHeight) * zoom, w = im.naturalWidth * k, h = im.naturalHeight * k;
    L.drawImage(im, (W - w) / 2 + px * (w - W) / 2, (H - h) / 2 + py * (h - H) / 2, w, h);
  }
  function facesOr(s, W, H) { // tracked faces, or one stand-in so the art still shows without tracking
    if (s.faces && s.faces.length) return s.faces;
    const cx = s.anchor.x * W, cy = s.anchor.y * H, w = W * 0.3;
    return [{ cx, cy, w, h: w * 1.3, angle: 0, chin: { x: cx, y: cy + w * 1.3 }, mouth: { x: cx, y: cy + w * 0.98 }, mouthOpen: 0, left: { x: cx - w / 2, y: cy + w * 0.55 }, right: { x: cx + w / 2, y: cy + w * 0.55 }, standIn: true }];
  }
  const anyMouth = (s) => (s.faces || []).some((f) => f.mouthOpen > 0.09);
  function rising(s, key, on, t, cool = 900) { // true once when `on` becomes true, with a cool-down
    const k = s.keys || (s.keys = {}), e = k[key] || (k[key] = { was: false, at: -1e9 });
    const fire = on && !e.was && t - e.at > cool; e.was = on; if (fire) e.at = t; return fire;
  }
  function shout(ctx, W, H, text, since, col, ms = 1500) {
    if (since > ms) return;
    const k = Math.min(1, since / 220), fade = since > ms - 400 ? (ms - since) / 400 : 1;
    ctx.save(); ctx.globalAlpha = Math.max(0, fade); ctx.textAlign = 'center';
    ctx.font = `800 ${Math.round(W * 0.11 * (0.65 + 0.35 * k))}px 'Young Serif', Georgia, serif`;
    ctx.lineWidth = W * 0.012; ctx.strokeStyle = 'rgba(20,10,0,.55)'; ctx.strokeText(text, W / 2, H * 0.16);
    ctx.fillStyle = col; ctx.fillText(text, W / 2, H * 0.16); ctx.restore();
  }
  function puff(x, px, py, r, a, col = '255,255,255') {
    const g = x.createRadialGradient(px, py, 0, px, py, r);
    g.addColorStop(0, `rgba(${col},${a})`); g.addColorStop(0.6, `rgba(${col},${a * 0.45})`); g.addColorStop(1, `rgba(${col},0)`);
    x.fillStyle = g; x.beginPath(); x.arc(px, py, r, 0, TAU); x.fill();
  }
  /* A cap on a tracked head. kind 'peak' = hiking cap with a peak, 'flat' = wool flat cap. off = flying offset. */
  function headCap(x, f, kind, col, dark, off) {
    const w = f.w * (kind === 'flat' ? 1.22 : 1.08), h = w * (kind === 'flat' ? 0.3 : 0.5);
    x.save(); x.translate(f.cx + (off ? off.x : 0), f.cy + f.h * 0.04 + (off ? off.y : 0)); x.rotate(f.angle + (off ? off.r : 0));
    if (kind === 'peak') { // peak pointing to the viewer's left
      const bg = x.createLinearGradient(-w * 0.9, 0, 0, h * 0.2); bg.addColorStop(0, dark); bg.addColorStop(1, col);
      x.fillStyle = bg; x.beginPath(); x.ellipse(-w * 0.42, -h * 0.02, w * 0.5, h * 0.2, -0.12, 0, TAU); x.fill();
    } else { x.fillStyle = dark; x.beginPath(); x.ellipse(-w * 0.1, h * 0.02, w * 0.6, h * 0.3, -0.06, 0, TAU); x.fill(); }
    const g = x.createRadialGradient(-w * 0.15, -h * 0.75, w * 0.05, 0, -h * 0.3, w * 0.7);
    g.addColorStop(0, '#ffffff33'); g.addColorStop(0.08, col); g.addColorStop(1, dark);
    x.fillStyle = col; x.beginPath(); x.moveTo(-w / 2, 0);
    x.bezierCurveTo(-w * 0.52, -h * (kind === 'flat' ? 0.9 : 1.25), w * 0.52, -h * (kind === 'flat' ? 1.05 : 1.25), w / 2, 0);
    x.quadraticCurveTo(0, h * 0.22, -w / 2, 0); x.fill(); x.fillStyle = g; x.fill();
    x.strokeStyle = 'rgba(0,0,0,.28)'; x.lineWidth = Math.max(1, w * 0.008);
    for (const u of [-0.25, 0, 0.25]) { x.beginPath(); x.moveTo(u * w * 0.2, -h * (kind === 'flat' ? 0.95 : 1.2)); x.quadraticCurveTo(u * w * 1.1, -h * 0.5, u * w * 1.5, h * 0.05); x.stroke(); }
    if (kind === 'flat') { x.fillStyle = dark; x.beginPath(); x.arc(0, -h * 0.97, w * 0.03, 0, TAU); x.fill(); }
    x.restore();
  }
  function glassOf(x, gx, gy, gs, tilt, level, juice, extra) { // tumbler; level 0..1
    x.save(); x.translate(gx, gy); x.rotate(tilt);
    const w = gs * 0.8, h = gs * 1.5, top = -h, tw = w * 1.12;
    x.beginPath(); x.moveTo(-tw / 2, top); x.lineTo(tw / 2, top); x.lineTo(w / 2, 0); x.lineTo(-w / 2, 0); x.closePath();
    x.save(); x.clip();
    x.fillStyle = 'rgba(255,255,255,.14)'; x.fillRect(-tw, top, tw * 2, h);
    const ly = -h * 0.88 * level, jg = x.createLinearGradient(0, ly, 0, 0); jg.addColorStop(0, juice[0]); jg.addColorStop(1, juice[1]);
    x.fillStyle = jg; x.fillRect(-tw, ly, tw * 2, -ly);
    x.fillStyle = 'rgba(255,255,255,.35)'; x.beginPath(); x.ellipse(0, ly, tw * 0.5, gs * 0.05, 0, 0, TAU); x.fill();
    if (extra) extra(x, w, h, ly);
    const sh = x.createLinearGradient(-tw / 2, 0, tw / 2, 0); sh.addColorStop(0, 'rgba(255,255,255,.5)'); sh.addColorStop(0.18, 'rgba(255,255,255,.05)'); sh.addColorStop(0.8, 'rgba(255,255,255,0)'); sh.addColorStop(1, 'rgba(255,255,255,.3)');
    x.fillStyle = sh; x.fillRect(-tw, top, tw * 2, h); x.restore();
    x.strokeStyle = 'rgba(255,255,255,.75)'; x.lineWidth = Math.max(1.5, gs * 0.03); x.stroke();
    x.beginPath(); x.ellipse(0, top, tw / 2, gs * 0.07, 0, 0, TAU); x.stroke();
    x.restore();
  }
  function caneLeaf(x, px, py, len, ang, c1, c2) {
    x.save(); x.translate(px, py); x.rotate(ang);
    const g = x.createLinearGradient(0, 0, len, 0); g.addColorStop(0, c2); g.addColorStop(0.5, c1); g.addColorStop(1, c2);
    x.fillStyle = g; x.beginPath(); x.moveTo(0, 0); x.quadraticCurveTo(len * 0.4, -len * 0.09, len, -len * 0.16); x.quadraticCurveTo(len * 0.45, len * 0.03, 0, len * 0.035); x.fill();
    x.strokeStyle = 'rgba(245,250,200,.5)'; x.lineWidth = Math.max(1, len * 0.008); x.beginPath(); x.moveTo(0, len * 0.015); x.quadraticCurveTo(len * 0.45, -len * 0.04, len * 0.96, -len * 0.15); x.stroke();
    x.restore();
  }
  function caneStalk(x, px, base, h, lean, t, ph) {
    const sw = Math.sin(t / 900 + ph) * 0.03 + lean, n = 7, w = h * 0.035;
    x.save(); x.translate(px, base); x.rotate(sw);
    for (let i = 0; i < n; i++) {
      const y0 = -h * i / n, y1 = -h * (i + 1) / n, g = x.createLinearGradient(-w, 0, w, 0);
      g.addColorStop(0, '#5d6b1e'); g.addColorStop(0.35, '#c9c45a'); g.addColorStop(0.7, '#9aa53a'); g.addColorStop(1, '#4b5a1a');
      x.fillStyle = g; x.fillRect(-w, y1, w * 2, y0 - y1);
      x.fillStyle = 'rgba(60,40,10,.55)'; x.fillRect(-w * 1.08, y1 - h * 0.004, w * 2.16, h * 0.008);
    }
    for (let i = 0; i < 6; i++) caneLeaf(x, 0, -h * (0.72 + i * 0.05), h * (0.42 - i * 0.02), -Math.PI / 2 + (i % 2 ? 1 : -1) * (0.5 + i * 0.12) + Math.sin(t / 700 + i + ph) * 0.06, '#a8c24a', '#4f7a2a');
    x.restore();
  }

  /* ---------- From Cliff to Glass · 1 · Boca do Risco ---------- */
  F['risco-wind'] = {
    id: 'risco-wind', tracked: true, name: 'Mouth of Risk', chapter: 'larano-h1', needsMask: true,
    hint: 'You are at Boca do Risco, above the north coast. Open your mouth to call the wind and hold on to your cap!',
    draw(ctx, W, H, t, s) {
      const a = ambient(ctx, t, s), f0 = s.face;
      const g = s.gust || (s.gust = { p: 0, at: -1e9, streaks: [], gulls: [0.2, 0.55, 0.85].map((u, i) => ({ u, v: 0.12 + i * 0.05, y: 0.12 + i * 0.07 })) });
      if (rising(s, 'gust', anyMouth(s), t, 2600)) { g.p = 1; g.at = t; }
      g.p = Math.max(0, g.p - 0.006);
      const wind = 0.3 + g.p;
      // real photo of the coast from the Boca do Risco path, with head parallax and sea haze
      const L = fxLayer('bg', W, H), bg = lazyImg('risco', 'img/trails/larano.jpg');
      if (bg) coverDraw(L, bg, W, H, 1.14, (f0 ? (0.5 - f0.cx / W) * 1.2 : 0) + Math.sin(t / 9000) * 0.25, 0.2);
      else { const sk = L.createLinearGradient(0, 0, 0, H); sk.addColorStop(0, '#cfe3ee'); sk.addColorStop(0.45, '#9cc4dc'); sk.addColorStop(0.46, '#2f6f9c'); sk.addColorStop(1, '#1d4f78'); L.fillStyle = sk; L.fillRect(0, 0, W, H); }
      const hz = L.createLinearGradient(0, H * 0.2, 0, H * 0.6); hz.addColorStop(0, 'rgba(235,244,250,.5)'); hz.addColorStop(1, 'rgba(235,244,250,0)'); L.fillStyle = hz; L.fillRect(0, 0, W, H);
      L.globalAlpha = 0.3; mist(L, W, H, t * (1 + g.p * 3)); L.globalAlpha = 1;
      for (const b of g.gulls) { // gulls riding the updraught
        b.u -= b.v * 0.004 * (0.6 + wind); if (b.u < -0.1) { b.u = 1.1; b.y = 0.08 + Math.random() * 0.25; }
        const x = b.u * W, y = b.y * H + Math.sin(t / 500 + b.v * 50) * H * 0.012, sp = W * 0.035, fl = Math.sin(t / 180 + b.v * 30) * 0.35;
        L.strokeStyle = 'rgba(250,250,250,.95)'; L.lineWidth = Math.max(2, W * 0.005); L.lineCap = 'round';
        L.beginPath(); L.moveTo(x - sp, y - sp * (0.3 + fl)); L.quadraticCurveTo(x - sp * 0.4, y - sp * 0.5, x, y); L.quadraticCurveTo(x + sp * 0.4, y - sp * 0.5, x + sp, y - sp * (0.3 + fl)); L.stroke();
      }
      cutPerson(L, s, W, H); ctx.drawImage(L.canvas, 0, 0); lightWrap(ctx, L.canvas, s, W, H);
      // cool sea light on the whole frame
      ctx.save(); ctx.globalCompositeOperation = 'soft-light'; ctx.fillStyle = 'rgba(150,200,235,.28)'; ctx.fillRect(0, 0, W, H); ctx.restore();
      // the cap: flies off with the gust and comes back
      const P = fxLayer('props', W, H), since = t - g.at;
      for (const f of facesOr(s, W, H)) {
        let off = null;
        if (since < 2400) { const u = since / 2400, back = u > 0.7 ? (u - 0.7) / 0.3 : 0, out = Math.min(1, u / 0.7), k = out * (1 - back);
          off = { x: -k * W * 0.75, y: -Math.sin(out * Math.PI) * H * 0.22 * (1 - back) - k * H * 0.05, r: -k * 5 }; }
        headCap(P, f, 'peak', '#1f6f63', '#0d3c35', off);
      }
      placeProps(ctx, P, a);
      // wind streaks and spray in front of everything
      while (g.streaks.length < 46) g.streaks.push({ x: Math.random(), y: Math.random(), l: 0.05 + Math.random() * 0.14, v: 0.6 + Math.random() });
      ctx.save(); ctx.lineCap = 'round';
      for (const k of g.streaks) {
        k.x -= k.v * 0.012 * wind; if (k.x < -0.25) { k.x = 1.1; k.y = Math.random(); }
        const y = k.y * H + Math.sin(k.x * 9 + k.v * 20) * H * 0.012;
        ctx.strokeStyle = `rgba(255,255,255,${0.1 + 0.3 * Math.min(1, wind - 0.3) + 0.06})`; ctx.lineWidth = Math.max(1, W * 0.0022 * k.v);
        ctx.beginPath(); ctx.moveTo(k.x * W, y); ctx.lineTo((k.x + k.l * wind) * W, y - H * 0.006); ctx.stroke();
        if (k.v > 1.25) puff(ctx, k.x * W, H * (0.82 + k.y * 0.2), W * 0.012 * wind, 0.35);
      }
      ctx.restore();
      shout(ctx, W, H, 'Whoooosh!', since, '#eaf6ff', 1500);
      grain(ctx, W, H);
      caption(ctx, W, H, 'The Mouth of Risk', 'From Cliff to Glass · Chapter 1 · Boca do Risco');
    }
  };

  /* ---------- From Cliff to Glass · 2 · the wine carriers ---------- */
  function wineskin(x, bx, by, sz, rot) { // goatskin "borracho": body, tied legs, neck spout up-left; returns the spout tip
    x.save(); x.translate(bx, by); x.rotate(rot);
    const g = x.createRadialGradient(-sz * 0.25, -sz * 0.3, sz * 0.05, 0, 0, sz * 1.1);
    g.addColorStop(0, '#d9a56e'); g.addColorStop(0.45, '#9a6034'); g.addColorStop(1, '#4a2a14');
    x.fillStyle = g; x.beginPath(); x.moveTo(-sz * 0.55, -sz * 0.55);
    x.bezierCurveTo(-sz * 1.05, -sz * 0.2, -sz * 0.95, sz * 0.7, -sz * 0.2, sz * 0.82);
    x.bezierCurveTo(sz * 0.6, sz * 0.95, sz * 1.0, sz * 0.3, sz * 0.8, -sz * 0.3);
    x.bezierCurveTo(sz * 0.65, -sz * 0.75, -sz * 0.1, -sz * 0.85, -sz * 0.55, -sz * 0.55); x.fill();
    for (const [px, py, r] of [[sz * 0.82, sz * 0.38, 0.5], [-sz * 0.3, sz * 0.86, 2.0], [sz * 0.72, -sz * 0.45, -0.6]]) { // tied-off legs
      x.save(); x.translate(px, py); x.rotate(r); x.fillStyle = '#7a4a26'; x.beginPath(); x.ellipse(sz * 0.12, 0, sz * 0.18, sz * 0.09, 0, 0, TAU); x.fill();
      x.strokeStyle = '#e9d8b0'; x.lineWidth = sz * 0.03; x.beginPath(); x.moveTo(sz * 0.02, -sz * 0.09); x.lineTo(sz * 0.02, sz * 0.09); x.stroke(); x.restore();
    }
    x.strokeStyle = 'rgba(40,20,8,.5)'; x.lineWidth = sz * 0.018; x.setLineDash([sz * 0.05, sz * 0.05]); // seam
    x.beginPath(); x.moveTo(-sz * 0.6, -sz * 0.3); x.quadraticCurveTo(0, sz * 0.25, sz * 0.7, -sz * 0.05); x.stroke(); x.setLineDash([]);
    x.fillStyle = 'rgba(255,235,200,.22)'; x.beginPath(); x.ellipse(-sz * 0.3, -sz * 0.25, sz * 0.3, sz * 0.14, -0.5, 0, TAU); x.fill();
    x.fillStyle = '#8a5730'; x.beginPath(); x.moveTo(-sz * 0.62, -sz * 0.42); x.lineTo(-sz * 0.98, -sz * 0.95); x.lineTo(-sz * 0.8, -sz * 1.02); x.lineTo(-sz * 0.4, -sz * 0.62); x.fill(); // neck
    x.strokeStyle = '#e9d8b0'; x.lineWidth = sz * 0.035; x.beginPath(); x.moveTo(-sz * 0.95, -sz * 0.78); x.lineTo(-sz * 0.7, -sz * 0.9); x.stroke();
    x.restore();
    const c = Math.cos(rot), sn = Math.sin(rot), tx = -sz * 0.9, ty = -sz * 1.0;
    return { x: bx + tx * c - ty * sn, y: by + tx * sn + ty * c };
  }
  F['borracho'] = {
    id: 'borracho', tracked: true, name: 'The wine carrier', chapter: 'larano-h2',
    hint: 'You carry a goatskin of grape must like the borracheiros. Open your mouth for a sip; tilt your head and it sloshes.',
    draw(ctx, W, H, t, s) {
      const a = ambient(ctx, t, s);
      ctx.save(); ctx.globalCompositeOperation = 'soft-light'; ctx.fillStyle = 'rgba(255,190,110,.3)'; ctx.fillRect(0, 0, W, H); ctx.restore();
      vignette(ctx, W, H, 'rgba(40,18,5,.55)');
      const P = fxLayer('props', W, H), D = s.drops || (s.drops = []);
      let sipping = false;
      for (const f of facesOr(s, W, H)) {
        const sz = f.w * 0.5 * s.scale, bx = f.cx + f.w * 0.95, by = f.chin.y + f.h * 0.45;
        P.strokeStyle = '#5a3418'; P.lineWidth = sz * 0.1; P.lineCap = 'round'; // strap over the far shoulder
        P.beginPath(); P.moveTo(bx - sz * 0.3, by - sz * 0.6); P.quadraticCurveTo(f.cx, f.chin.y + f.h * 0.42, f.cx - f.w * 0.75, f.chin.y + f.h * 0.2); P.stroke();
        const tip = wineskin(P, bx, by, sz, f.angle * 1.6 + Math.sin(t / 420) * 0.05);
        if (f.mouthOpen > 0.09 && !f.standIn) { // a thin stream of must from the spout to the mouth
          sipping = true;
          const mx = f.mouth.x, my = f.mouth.y, cxp = (tip.x + mx) / 2, cyp = Math.min(tip.y, my) - f.h * 0.35;
          const sg = P.createLinearGradient(tip.x, tip.y, mx, my); sg.addColorStop(0, '#7a1230'); sg.addColorStop(1, '#b3243f');
          P.strokeStyle = sg; P.lineWidth = sz * 0.07; P.setLineDash([sz * 0.5, sz * 0.06]); P.lineDashOffset = -t / 6;
          P.beginPath(); P.moveTo(tip.x, tip.y); P.quadraticCurveTo(cxp, cyp, mx, my); P.stroke(); P.setLineDash([]);
          P.strokeStyle = 'rgba(255,200,210,.5)'; P.lineWidth = sz * 0.02; P.beginPath(); P.moveTo(tip.x, tip.y - sz * 0.01); P.quadraticCurveTo(cxp, cyp - sz * 0.02, mx, my - sz * 0.01); P.stroke();
          if (Math.random() < 0.35) D.push({ x: mx + (Math.random() - 0.5) * f.w * 0.2, y: my, vx: (Math.random() - 0.5) * 2, vy: -1 - Math.random() * 2, r: sz * (0.02 + Math.random() * 0.03), life: 1 });
        }
      }
      for (const d of D) { d.x += d.vx; d.y += d.vy; d.vy += 0.35; d.life -= 0.03; P.fillStyle = `rgba(150,25,55,${Math.max(0, d.life)})`; P.beginPath(); P.arc(d.x, d.y, d.r, 0, TAU); P.fill(); }
      s.drops = D.filter((d) => d.life > 0);
      placeProps(ctx, P, a);
      const k = s.sip || (s.sip = { ms: 0, at: -1e9, last: t }); const dt = Math.min(60, t - k.last); k.last = t;
      k.ms = sipping ? k.ms + dt : 0; if (k.ms > 1300 && t - k.at > 3000) { k.at = t; k.ms = 0; }
      shout(ctx, W, H, 'Saúde!', t - k.at, '#ffd36a');
      grain(ctx, W, H);
      caption(ctx, W, H, 'The Wine Carriers', 'From Cliff to Glass · Chapter 2 · Larano');
    }
  };

  /* ---------- From Cliff to Glass · 3 · the steam mill ---------- */
  F['mill-steam'] = {
    id: 'mill-steam', tracked: true, name: 'Steam since 1927', chapter: 'larano-h3',
    hint: 'A mill master’s cap for everyone. Open your mouth to blow the steam whistle!',
    draw(ctx, W, H, t, s) {
      const a = ambient(ctx, t, s), m = s.mill || (s.mill = { st: [], at: -1e9 });
      const blowing = anyMouth(s); if (rising(s, 'whistle', blowing, t, 1200)) m.at = t;
      ctx.save(); ctx.globalCompositeOperation = 'soft-light'; ctx.fillStyle = 'rgba(255,170,90,.32)'; ctx.fillRect(0, 0, W, H); ctx.restore();
      vignette(ctx, W, H, 'rgba(30,18,10,.6)');
      const P = fxLayer('props', W, H);
      caneStalk(P, W * 0.03, H * 1.02, H * 0.72, -0.05, t, 0); caneStalk(P, W * 0.1, H * 1.04, H * 0.5, 0.03, t, 2); caneStalk(P, W * 0.97, H * 1.03, H * 0.62, 0.04, t, 4);
      // brass whistle on a copper pipe, top right
      const wx = W * 0.84, wy = H * 0.2, ws = W * 0.05;
      let g = P.createLinearGradient(wx - ws * 0.3, 0, wx + ws * 0.3, 0); g.addColorStop(0, '#6a3518'); g.addColorStop(0.4, '#e0935a'); g.addColorStop(1, '#5a2a12');
      P.fillStyle = g; P.fillRect(wx - ws * 0.28, wy, ws * 0.56, -H * 0.25);
      g = P.createLinearGradient(wx - ws, 0, wx + ws, 0); g.addColorStop(0, '#7a5a12'); g.addColorStop(0.3, '#ffe9a0'); g.addColorStop(0.55, '#d9a93a'); g.addColorStop(1, '#6a4a0c');
      P.fillStyle = g; P.beginPath(); P.roundRect(wx - ws * 0.7, wy, ws * 1.4, ws * 2.2, ws * 0.3); P.fill();
      P.fillStyle = '#2a1c06'; P.fillRect(wx - ws * 0.7, wy + ws * 0.9, ws * 1.4, ws * 0.22);
      P.fillStyle = g; P.beginPath(); P.ellipse(wx, wy + ws * 2.2, ws * 0.9, ws * 0.3, 0, 0, TAU); P.fill();
      const faces = facesOr(s, W, H);
      for (const f of faces) headCap(P, f, 'flat', '#5a5148', '#2a2520');
      placeProps(ctx, P, a);
      // steam: idle wisps from the whistle, a jet while blowing, and out of both ears
      const add = (x, y, vx, vy, r) => m.st.push({ x, y, vx, vy, r, life: 1 });
      if (Math.random() < 0.25) add(wx, wy + ws * 1.2, (Math.random() - 0.5) * 0.6, -0.8, ws * 0.5);
      if (blowing) {
        for (let i = 0; i < 3; i++) add(wx + (Math.random() - 0.5) * ws, wy + ws, -3 - Math.random() * 3, -2 - Math.random() * 3, ws * (0.7 + Math.random()));
        for (const f of faces) if (f.mouthOpen > 0.09) for (const [e, d] of [[f.left, -1], [f.right, 1]]) add(e.x, e.y, d * (3 + Math.random() * 3), -1 - Math.random() * 1.5, f.w * 0.12);
      }
      ctx.save(); ctx.globalCompositeOperation = 'screen';
      for (const p of m.st) { p.x += p.vx; p.y += p.vy; p.vx *= 0.97; p.vy = p.vy * 0.97 - 0.05; p.r *= 1.025; p.life -= 0.016; puff(ctx, p.x, p.y, p.r, 0.55 * Math.max(0, p.life), '250,250,245'); }
      ctx.restore(); m.st = m.st.filter((p) => p.life > 0).slice(-160);
      shout(ctx, W, H, 'Tuuuut!', t - m.at, '#ffe9a0', 1300);
      grain(ctx, W, H);
      caption(ctx, W, H, 'Steam Since 1927', 'From Cliff to Glass · Chapter 3 · Porto da Cruz');
    }
  };

  /* ---------- From Cliff to Glass · 4 · the toast (same filter for everyone) ---------- */
  F['cane-toast'] = {
    id: 'cane-toast', tracked: true, name: 'From Cliff to Glass', chapter: 'larano-h4', draggable: true, lamp: true,
    hint: 'A crown of sugar cane for everyone. Drag the glass of cane juice up to your mouth to make a toast: Saúde!',
    draw(ctx, W, H, t, s) {
      const a = ambient(ctx, t, s);
      ctx.save(); ctx.globalCompositeOperation = 'soft-light'; ctx.fillStyle = 'rgba(255,205,110,.36)'; ctx.fillRect(0, 0, W, H); ctx.restore();
      vignette(ctx, W, H, 'rgba(35,25,5,.55)');
      const P = fxLayer('props', W, H);
      for (const f of facesOr(s, W, H)) { // cane leaves fanning up from the hairline
        const n = 9, len = f.w * 0.85 * s.scale;
        for (let i = 0; i < n; i++) { const u = (i / (n - 1)) * 2 - 1, sw = Math.sin(t / 600 + i) * 0.05;
          caneLeaf(P, f.cx + Math.cos(f.angle) * u * f.w * 0.42, f.cy + Math.sin(f.angle) * u * f.w * 0.42 + f.h * 0.03 * (1 - u * u), len * (1 - Math.abs(u) * 0.3), f.angle - Math.PI / 2 + u * 0.9 + sw, i % 2 ? '#b9cf55' : '#8fb23e', '#3f6a22'); }
        P.fillStyle = '#c9c45a'; P.save(); P.translate(f.cx, f.cy + f.h * 0.03); P.rotate(f.angle); P.beginPath(); P.roundRect(-f.w * 0.5, -f.w * 0.035, f.w, f.w * 0.07, f.w * 0.03); P.fill(); P.restore();
      }
      const gp = s.lamp || (s.lamp = { x: 0.8, y: 0.8 }), gx = gp.x * W, gy = gp.y * H, gs = W * 0.13 * s.scale;
      const g = s.toast || (s.toast = { at: -1e9, near: false, sparks: [], n: 0 }), f = s.face;
      const near = !!f && Math.hypot(gx - f.mouth.x, gy - gs * 1.2 - f.mouth.y) < f.w * 0.8;
      if (near && !g.near && t - g.at > 2500) { g.at = t; g.n++; for (let i = 0; i < 70; i++) g.sparks.push({ x: gx, y: gy - gs * 1.4, vx: (Math.random() - 0.5) * W * 0.014, vy: -Math.random() * H * 0.016, life: 1, r: W * (0.004 + Math.random() * 0.006) }); }
      g.near = near; const since = t - g.at, toasting = since < 2200;
      glassOf(P, gx, gy, gs, toasting ? -0.55 * Math.sin(Math.min(1, since / 400) * Math.PI / 2) : Math.sin(t / 900) * 0.04, toasting ? 0.9 - 0.5 * Math.min(1, since / 1500) : 0.9, ['#d8d66a', '#8fa32a'],
        (x, w, h, ly) => { x.fillStyle = 'rgba(255,255,255,.55)'; for (const [u, v] of [[-0.2, 0.25], [0.18, 0.5]]) { x.save(); x.translate(w * u, ly * (1 - v) + h * 0.02); x.rotate(u * 3); x.fillRect(-w * 0.16, -w * 0.16, w * 0.32, w * 0.32); x.restore(); }
          const cg = x.createLinearGradient(w * 0.1, 0, w * 0.3, 0); cg.addColorStop(0, '#c9c45a'); cg.addColorStop(1, '#6f7a22'); x.save(); x.rotate(0.14); x.fillStyle = cg; x.fillRect(w * 0.12, -h * 1.25, w * 0.16, h * 1.2); x.fillStyle = 'rgba(60,40,10,.5)'; x.fillRect(w * 0.11, -h * 0.8, w * 0.18, h * 0.02); x.restore(); });
      placeProps(ctx, P, a);
      ctx.save(); ctx.globalCompositeOperation = 'lighter'; g.sparks = g.sparks.filter((p) => p.life > 0);
      for (const p of g.sparks) { p.x += p.vx; p.y += p.vy; p.vy += H * 0.0005; p.life -= 0.014; ctx.fillStyle = `rgba(${p.r > W * 0.007 ? '210,255,120' : '255,225,110'},${p.life})`; ctx.beginPath(); ctx.arc(p.x, p.y, p.r, 0, TAU); ctx.fill(); }
      ctx.restore();
      if (toasting) shout(ctx, W, H, 'Saúde!', since, '#ffe07a', 2200);
      grain(ctx, W, H);
      caption(ctx, W, H, 'From Cliff to Glass', 'From Cliff to Glass · Chapter 4 · Porto da Cruz');
    }
  };

  /* ---------- The Other Island · 1 · the cannon of Pico do Castelo ---------- */
  F['ps-cannon'] = {
    id: 'ps-cannon', tracked: true, name: 'The refuge’s cannon', chapter: 'ps-h1',
    hint: 'Pirates on the horizon! Open your mouth to fire the old cannon of Pico do Castelo.',
    draw(ctx, W, H, t, s) {
      const a = ambient(ctx, t, s), c = s.cannon || (s.cannon = { at: -1e9, n: 0, smoke: [], ball: null });
      if (rising(s, 'fire', anyMouth(s), t, 1700)) { c.at = t; c.n++; c.ball = { x: W * 0.6, y: H * 0.72, vx: W * 0.02, vy: -H * 0.018 };
        for (let i = 0; i < 26; i++) c.smoke.push({ x: W * 0.6, y: H * 0.72, vx: 2 + Math.random() * 7, vy: -Math.random() * 4 - 1, r: W * (0.02 + Math.random() * 0.04), life: 1 }); }
      const since = t - c.at, rec = since < 600 ? Math.sin((1 - since / 600) * Math.PI / 2) * W * 0.05 : 0;
      ctx.save(); ctx.globalCompositeOperation = 'soft-light'; ctx.fillStyle = 'rgba(255,200,120,.3)'; ctx.fillRect(0, 0, W, H); ctx.restore();
      const P = fxLayer('props', W, H);
      // stone plinth
      let g = P.createLinearGradient(0, H * 0.84, 0, H); g.addColorStop(0, '#9a9488'); g.addColorStop(1, '#4e4a44');
      P.fillStyle = g; P.beginPath(); P.moveTo(-W * 0.02, H * 0.86); P.lineTo(W * 0.46, H * 0.84); P.lineTo(W * 0.5, H * 1.01); P.lineTo(-W * 0.02, H * 1.01); P.fill();
      P.strokeStyle = 'rgba(30,28,25,.45)'; P.lineWidth = 2; for (let i = 0; i < 5; i++) { P.beginPath(); P.moveTo(W * 0.09 * i, H * (0.862 - i * 0.004)); P.lineTo(W * (0.09 * i + 0.02), H); P.stroke(); }
      for (const u of [0.08, 0.3]) { P.fillStyle = '#b8b2a4'; P.beginPath(); P.moveTo(W * u, H * 0.87); P.lineTo(W * (u + 0.03), H * 0.76); P.lineTo(W * (u + 0.09), H * 0.76); P.lineTo(W * (u + 0.11), H * 0.87); P.fill(); }
      // rusted iron barrel
      P.save(); P.translate(W * 0.02 - rec, H * 0.79); P.rotate(-0.12);
      const bl = W * 0.6, br = H * 0.045;
      g = P.createLinearGradient(0, -br, 0, br); g.addColorStop(0, '#3a2219'); g.addColorStop(0.3, '#a8623f'); g.addColorStop(0.5, '#7a4630'); g.addColorStop(1, '#22130d');
      P.fillStyle = g; P.beginPath(); P.moveTo(0, -br * 1.25); P.lineTo(bl, -br * 0.85); P.lineTo(bl, br * 0.85); P.lineTo(0, br * 1.25); P.closePath(); P.fill();
      for (const u of [0.02, 0.22, 0.5, 0.86, 0.97]) { const r = br * (1.25 - 0.4 * u) * 1.12; P.fillStyle = g; P.fillRect(bl * u, -r, bl * 0.035, r * 2); P.fillStyle = 'rgba(0,0,0,.25)'; P.fillRect(bl * u + bl * 0.03, -r, bl * 0.006, r * 2); }
      P.fillStyle = g; P.beginPath(); P.arc(-br * 0.5, 0, br * 0.7, 0, TAU); P.fill();
      P.fillStyle = '#0c0706'; P.beginPath(); P.ellipse(bl, 0, br * 0.3, br * 0.62, 0, 0, TAU); P.fill();
      P.fillStyle = 'rgba(255,200,150,.12)'; for (let i = 0; i < 40; i++) P.fillRect(Math.random() * bl, (Math.random() - 0.5) * br * 1.6, 3, 2); // rust flecks
      P.restore();
      if (c.ball) { c.ball.x += c.ball.vx; c.ball.y += c.ball.vy; c.ball.vy += H * 0.0005; const r = W * 0.022 * Math.max(0.3, 1 - since / 1600);
        g = P.createRadialGradient(c.ball.x - r * 0.3, c.ball.y - r * 0.3, 0, c.ball.x, c.ball.y, r); g.addColorStop(0, '#77706a'); g.addColorStop(1, '#141210'); P.fillStyle = g; P.beginPath(); P.arc(c.ball.x, c.ball.y, r, 0, TAU); P.fill();
        if (c.ball.x > W * 1.1 || since > 1600) c.ball = null; }
      placeProps(ctx, P, a);
      if (since < 220) { ctx.save(); ctx.globalCompositeOperation = 'lighter'; puff(ctx, W * 0.62, H * 0.715, W * 0.3 * (1 - since / 220) + W * 0.05, 0.95, '255,220,140'); ctx.fillStyle = `rgba(255,240,200,${0.25 * (1 - since / 220)})`; ctx.fillRect(0, 0, W, H); ctx.restore(); }
      for (const p of c.smoke) { p.x += p.vx; p.y += p.vy; p.vx *= 0.95; p.vy = p.vy * 0.96 - 0.04; p.r *= 1.03; p.life -= 0.012; puff(ctx, p.x, p.y, p.r, 0.5 * Math.max(0, p.life), '225,220,210'); }
      c.smoke = c.smoke.filter((p) => p.life > 0);
      shout(ctx, W, H, 'BUM!', since, '#ffd27a', 1100);
      if (c.n) { ctx.fillStyle = '#fff6e0'; ctx.textAlign = 'right'; ctx.font = `700 ${Math.round(W * 0.032)}px Raleway, sans-serif`; ctx.shadowColor = 'rgba(0,0,0,.6)'; ctx.shadowBlur = 6; ctx.fillText(`Pirate ships turned away: ${c.n}`, W * 0.95, H * 0.07); ctx.shadowColor = 'transparent'; }
      grain(ctx, W, H);
      caption(ctx, W, H, 'The Castle That Was a Refuge', 'The Other Island · Chapter 1 · Pico do Castelo');
    }
  };

  /* ---------- The Other Island · 2 · a forest planted by hand ---------- */
  function pine(x, px, base, h, k, seed) { // Aleppo-pine look: leaning trunk, flat cloud canopy; k = growth 0..1
    if (k <= 0) return; const hh = h * k, lean = Math.sin(seed * 7) * 0.12;
    x.save(); x.translate(px, base); x.rotate(lean);
    const tg = x.createLinearGradient(-hh * 0.03, 0, hh * 0.03, 0); tg.addColorStop(0, '#3a2516'); tg.addColorStop(0.5, '#8a5c3a'); tg.addColorStop(1, '#2a1a0e');
    x.fillStyle = tg; x.beginPath(); x.moveTo(-hh * 0.03, 0); x.quadraticCurveTo(hh * 0.03, -hh * 0.4, -hh * 0.012, -hh * 0.8); x.lineTo(hh * 0.012, -hh * 0.8); x.quadraticCurveTo(hh * 0.07, -hh * 0.4, hh * 0.035, 0); x.fill();
    const blobs = [[0, -0.86, 0.3], [-0.2, -0.8, 0.22], [0.22, -0.78, 0.24], [-0.08, -0.98, 0.2], [0.12, -0.95, 0.18], [-0.32, -0.7, 0.14], [0.34, -0.68, 0.15]];
    for (const [bx, by, br] of blobs) { const cx = bx * hh, cy = by * hh, r = br * hh * (0.6 + 0.4 * k);
      const g = x.createRadialGradient(cx - r * 0.3, cy - r * 0.45, r * 0.05, cx, cy, r); g.addColorStop(0, '#7fa35c'); g.addColorStop(0.4, '#2f6236'); g.addColorStop(1, '#10281a');
      x.fillStyle = g; x.beginPath(); x.ellipse(cx, cy, r, r * 0.5, 0, 0, TAU); x.fill(); }
    x.restore();
  }
  F['ps-forest'] = {
    id: 'ps-forest', tracked: true, name: 'A forest planted by hand', chapter: 'ps-h2', needsMask: true,
    hint: 'The peak was bare. Open your mouth to plant a pine behind you and watch the forest grow.',
    draw(ctx, W, H, t, s) {
      ambient(ctx, t, s);
      const fo = s.forest || (s.forest = { trees: [], last: t });
      const plant = () => { if (fo.trees.length < 16) { const n = fo.trees.length, u = ((n * 0.618) % 1); fo.trees.push({ u: 0.04 + u * 0.92, d: 0.35 + ((n * 0.37) % 1) * 0.65, born: t, seed: n + 1 }); } };
      if (rising(s, 'plant', anyMouth(s), t, 500)) plant();
      if (!fo.trees.length) plant();
      const L = fxLayer('bg', W, H), order = [...fo.trees].sort((p, q) => p.d - q.d);
      for (const tr of order) { const k = Math.min(1, (t - tr.born) / 2600), e = 1 - Math.pow(1 - k, 3);
        L.globalAlpha = 0.55 + 0.45 * tr.d; pine(L, tr.u * W, H * (0.78 + tr.d * 0.24), H * (0.35 + tr.d * 0.5), e, tr.seed); }
      L.globalAlpha = 1; cutPerson(L, s, W, H);
      ctx.save(); ctx.shadowColor = 'rgba(0,0,0,.35)'; ctx.shadowBlur = W * 0.02; ctx.drawImage(L.canvas, 0, 0); ctx.restore();
      // the more trees, the greener and softer the light
      const n = fo.trees.length; ctx.save(); ctx.globalCompositeOperation = 'soft-light'; ctx.fillStyle = `rgba(${200 - n * 6},${190 + n * 3},110,${0.3})`; ctx.fillRect(0, 0, W, H); ctx.restore();
      particles(ctx, W, H, s, { count: 14 + n, top: 0.1, green: 235 });
      ctx.fillStyle = '#fff6e0'; ctx.textAlign = 'right'; ctx.font = `700 ${Math.round(W * 0.032)}px Raleway, sans-serif`; ctx.shadowColor = 'rgba(0,0,0,.6)'; ctx.shadowBlur = 6;
      ctx.fillText(`Pines planted: ${n}${n >= 16 ? ' · a forest!' : ''}`, W * 0.95, H * 0.07); ctx.shadowColor = 'transparent';
      grain(ctx, W, H);
      caption(ctx, W, H, 'A Forest Planted by Hand', 'The Other Island · Chapter 2 · Pico do Castelo');
    }
  };

  /* ---------- The Other Island · 3 · basalt prisms ---------- */
  function prism(x, px, base, w, h, tone) { // hexagonal column: three lit faces and a cap
    const cols = [[58, 56, 54], [98, 94, 88], [140, 134, 124]], f = (c, k) => `rgb(${c.map((v) => Math.round(v * k * tone)).join(',')})`;
    const xs = [px - w / 2, px - w * 0.18, px + w * 0.22, px + w / 2];
    for (let i = 0; i < 3; i++) { const g = x.createLinearGradient(0, base - h, 0, base); g.addColorStop(0, f(cols[i], 1.12)); g.addColorStop(1, f(cols[i], 0.6));
      x.fillStyle = g; x.fillRect(xs[i], base - h, xs[i + 1] - xs[i] + 0.5, h); }
    x.fillStyle = f([168, 160, 146], 1); x.beginPath(); x.moveTo(xs[0], base - h); x.lineTo(px - w * 0.3, base - h - w * 0.2); x.lineTo(px + w * 0.34, base - h - w * 0.2); x.lineTo(xs[3], base - h); x.lineTo(xs[2], base - h + w * 0.06); x.lineTo(xs[1], base - h + w * 0.06); x.fill();
    x.strokeStyle = 'rgba(15,14,12,.45)'; x.lineWidth = 1.5; // cooling cracks
    for (let y = base - h * 0.85; y < base; y += w * (0.9 + ((px * 13) % 7) / 10)) { x.beginPath(); x.moveTo(xs[0], y); x.lineTo(xs[1], y + w * 0.05); x.lineTo(xs[2], y - w * 0.03); x.lineTo(xs[3], y + w * 0.02); x.stroke(); }
    x.fillStyle = 'rgba(190,150,60,.16)'; x.fillRect(xs[1], base - h * 0.55, (xs[2] - xs[1]) * 0.6, h * 0.16); // lichen
  }
  F['ps-prisms'] = {
    id: 'ps-prisms', tracked: true, name: 'Basalt organ', chapter: 'ps-h3', needsMask: true,
    hint: 'Basalt columns rise around you like organ pipes. Open your mouth and sing: the louder, the higher they grow.',
    draw(ctx, W, H, t, s) {
      ambient(ctx, t, s);
      const o = s.organ || (s.organ = { k: 0.6 }), open = Math.max(0, ...(s.faces || []).map((f) => f.mouthOpen));
      const target = 0.6 + Math.min(0.4, Math.max(0, open - 0.05) * 2.6); o.k += (target - o.k) * 0.08;
      const L = fxLayer('bg', W, H), n = 17, cw = W / (n - 2);
      for (let pass = 0; pass < 2; pass++) for (let i = 0; i < n; i++) {
        const u = i / (n - 1), edge = Math.abs(u - 0.5) * 2, prof = 0.25 + 0.75 * Math.pow(edge, 1.3);
        const vib = open > 0.09 ? Math.sin(t / 40 + i * 1.7) * H * 0.004 : 0, jit = ((i * 37 + pass * 11) % 10) / 10;
        const h = H * (pass ? 1.0 : 0.82) * prof * (o.k + jit * 0.1) + vib;
        prism(L, (i - 0.5 + pass * 0.5) * cw, H * (pass ? 1.02 : 0.98), cw * (pass ? 1.08 : 0.95), h, pass ? 1 : 0.72);
      }
      cutPerson(L, s, W, H); ctx.save(); ctx.shadowColor = 'rgba(0,0,0,.4)'; ctx.shadowBlur = W * 0.025; ctx.drawImage(L.canvas, 0, 0); ctx.restore();
      lightWrap(ctx, L.canvas, s, W, H);
      ctx.save(); ctx.globalCompositeOperation = 'soft-light'; ctx.fillStyle = 'rgba(255,210,150,.26)'; ctx.fillRect(0, 0, W, H); ctx.restore();
      if (open > 0.09) { ctx.save(); ctx.strokeStyle = 'rgba(255,240,210,.5)'; ctx.lineWidth = 3; // sound rings from the singer
        for (const f of s.faces) if (f.mouthOpen > 0.09) for (let r = 0; r < 3; r++) { const rr = ((t / 600 + r / 3) % 1); ctx.globalAlpha = 1 - rr; ctx.beginPath(); ctx.arc(f.mouth.x, f.mouth.y, f.w * (0.3 + rr * 1.4), 0, TAU); ctx.stroke(); }
        ctx.restore(); }
      grain(ctx, W, H);
      caption(ctx, W, H, 'Basalt Prisms', 'The Other Island · Chapter 3 · Pico Branco');
    }
  };

  /* ---------- The Other Island · 4 · the original bolo do caco ---------- */
  function windmill(x, px, py, sz, rot) { // Porto Santo mill: stone base, wooden body, triangular cloth sails
    let g = x.createLinearGradient(px - sz, 0, px + sz, 0); g.addColorStop(0, '#8e8676'); g.addColorStop(0.5, '#d8d0bc'); g.addColorStop(1, '#6e675a');
    x.fillStyle = g; x.beginPath(); x.moveTo(px - sz * 0.75, py + sz * 1.7); x.lineTo(px - sz * 0.6, py + sz * 0.9); x.lineTo(px + sz * 0.6, py + sz * 0.9); x.lineTo(px + sz * 0.75, py + sz * 1.7); x.fill();
    g = x.createLinearGradient(px - sz, 0, px + sz, 0); g.addColorStop(0, '#4a3220'); g.addColorStop(0.5, '#9a7248'); g.addColorStop(1, '#3a2616');
    x.fillStyle = g; x.beginPath(); x.moveTo(px - sz * 0.55, py + sz * 0.9); x.lineTo(px - sz * 0.42, py - sz * 0.25); x.lineTo(px, py - sz * 0.7); x.lineTo(px + sz * 0.42, py - sz * 0.25); x.lineTo(px + sz * 0.55, py + sz * 0.9); x.fill();
    x.save(); x.translate(px, py); x.rotate(rot);
    for (let i = 0; i < 6; i++) { x.rotate(TAU / 6); x.strokeStyle = '#3a2616'; x.lineWidth = sz * 0.05; x.beginPath(); x.moveTo(0, 0); x.lineTo(0, -sz * 1.5); x.stroke();
      const sg = x.createLinearGradient(0, 0, sz * 0.5, 0); sg.addColorStop(0, '#fffaf0'); sg.addColorStop(1, '#d9cfbb'); x.fillStyle = sg; x.beginPath(); x.moveTo(0, -sz * 1.45); x.lineTo(sz * 0.55, -sz * 0.55); x.lineTo(0, -sz * 0.3); x.fill(); }
    x.fillStyle = '#2a1a0e'; x.beginPath(); x.arc(0, 0, sz * 0.1, 0, TAU); x.fill(); x.restore();
  }
  F['ps-caco'] = {
    id: 'ps-caco', tracked: true, name: 'The original bolo do caco', chapter: 'ps-h4', draggable: true, lamp: true,
    hint: 'Drag the warm bolo do caco to your mouth and open wide to take a bite. Five bites and it is gone!',
    draw(ctx, W, H, t, s) {
      const a = ambient(ctx, t, s), b = s.caco || (s.caco = { bites: 0, at: -1e9, crumbs: [], done: -1e9, rot: 0 });
      ctx.save(); ctx.globalCompositeOperation = 'soft-light'; ctx.fillStyle = 'rgba(255,205,130,.34)'; ctx.fillRect(0, 0, W, H); ctx.restore();
      vignette(ctx, W, H, 'rgba(45,28,8,.5)');
      const P = fxLayer('props', W, H);
      b.rot += 0.012 + ((s.face ? Math.abs(s.face.angle) : 0) * 0.08);
      windmill(P, W * 0.14, H * 0.2, W * 0.07, b.rot);
      const gp = s.lamp || (s.lamp = { x: 0.76, y: 0.78 }), bx = gp.x * W, by = gp.y * H, r = W * 0.15 * s.scale, f = s.face;
      const near = !!f && Math.hypot(bx - f.mouth.x, by - f.mouth.y) < r * 1.15;
      if (rising(s, 'bite', near && f.mouthOpen > 0.09, t, 550) && t - b.done > 1500) {
        b.bites++; b.at = t;
        for (let i = 0; i < 16; i++) b.crumbs.push({ x: f.mouth.x, y: f.mouth.y, vx: (Math.random() - 0.5) * 7, vy: -Math.random() * 4, r: r * (0.015 + Math.random() * 0.03), life: 1 });
        if (b.bites >= 5) { b.done = t; }
      }
      if (b.bites >= 5 && t - b.done > 1500) { b.bites = 0; }
      if (b.bites < 5) {
        const B = fxLayer('bread', W, H), th = r * 0.3;
        let g = B.createLinearGradient(0, by, 0, by + th * 1.4); g.addColorStop(0, '#e9d3a6'); g.addColorStop(1, '#a9834e');
        B.fillStyle = g; B.beginPath(); B.ellipse(bx, by + th, r, r * 0.42, 0, 0, TAU); B.fill(); B.fillRect(bx - r, by, r * 2, th); // side
        g = B.createRadialGradient(bx - r * 0.2, by - r * 0.1, r * 0.1, bx, by, r); g.addColorStop(0, '#f1dcae'); g.addColorStop(0.55, '#d9a860'); g.addColorStop(0.85, '#a96a2c'); g.addColorStop(1, '#7a4418');
        B.fillStyle = g; B.beginPath(); B.ellipse(bx, by, r, r * 0.42, 0, 0, TAU); B.fill(); // toasted top
        for (let i = 0; i < 26; i++) { const an = i * 2.4, rr = r * (0.15 + ((i * 53) % 70) / 100); B.fillStyle = i % 3 ? 'rgba(90,45,12,.28)' : 'rgba(255,250,235,.55)'; B.beginPath(); B.ellipse(bx + Math.cos(an) * rr, by + Math.sin(an) * rr * 0.42, r * 0.06, r * 0.025, an, 0, TAU); B.fill(); }
        g = B.createRadialGradient(bx, by, 0, bx, by, r * 0.5); g.addColorStop(0, 'rgba(255,236,150,.85)'); g.addColorStop(1, 'rgba(255,236,150,0)'); B.fillStyle = g; B.beginPath(); B.ellipse(bx + r * 0.05, by, r * 0.5, r * 0.2, 0, 0, TAU); B.fill(); // garlic butter
        B.fillStyle = '#3f7a2a'; for (let i = 0; i < 14; i++) { const an = i * 1.9, rr = r * 0.4 * ((i * 31) % 10) / 10; B.fillRect(bx + Math.cos(an) * rr, by + Math.sin(an) * rr * 0.4, r * 0.03, r * 0.012); }
        B.globalCompositeOperation = 'destination-out'; // bites, from the side nearest the mouth round the edge
        for (let i = 0; i < b.bites; i++) { const an = -Math.PI / 2 - 0.9 + i * 0.75; for (let j = -1; j <= 1; j++) { B.beginPath(); B.arc(bx + Math.cos(an + j * 0.16) * r * 0.95, by + Math.sin(an + j * 0.16) * r * 0.4 + th * 0.4, r * 0.3, 0, TAU); B.fill(); } }
        P.drawImage(B.canvas, 0, 0);
        for (let i = 0; i < 3; i++) puff(P, bx + (i - 1) * r * 0.35 + Math.sin(t / 500 + i) * r * 0.1, by - r * (0.5 + ((t / 1400 + i / 3) % 1) * 0.9), r * 0.22, 0.16 * (1 - ((t / 1400 + i / 3) % 1))); // warmth
      }
      for (const c of b.crumbs) { c.x += c.vx; c.y += c.vy; c.vy += 0.4; c.life -= 0.02; P.fillStyle = `rgba(214,170,100,${Math.max(0, c.life)})`; P.beginPath(); P.arc(c.x, c.y, c.r, 0, TAU); P.fill(); }
      b.crumbs = b.crumbs.filter((c) => c.life > 0);
      placeProps(ctx, P, a);
      shout(ctx, W, H, b.bites >= 5 ? 'Bom apetite!' : 'Nham!', b.bites >= 5 ? t - b.done : t - b.at, '#ffe2a0', b.bites >= 5 ? 1500 : 700);
      grain(ctx, W, H);
      caption(ctx, W, H, 'The Original Bolo do Caco', 'The Other Island · Chapter 4 · Porto Santo');
    }
  };

  MTT.filters = F;
  MTT.loadFilterAssets();
})(window.MTT = window.MTT || {});
