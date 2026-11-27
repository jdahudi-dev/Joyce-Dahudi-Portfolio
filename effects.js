/* effects.js : effets visuels et interactions. JavaScript natif, aucune dépendance.
   S'exécute après content.js, render.js et script.js, sans les modifier.
   Si « réduire les animations » est actif, les effets de mouvement sont désactivés. */
(() => {
  const RM = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const FINE = matchMedia('(hover: hover) and (pointer: fine)').matches;
  const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const mk = (t, c, h) => { const e = document.createElement(t); if (c) e.className = c; if (h) e.innerHTML = h; return e; };
  const hero = $('.hero'), body = document.body;

  // Écran de chargement, puis lancement de l'intro (jamais plus de 3 s)
  const go = () => body.classList.add('go');
  if (RM) go(); else {
    const L = mk('div', 'loader', '<b>JD</b><span><i></i></span>'); L.setAttribute('aria-hidden', 'true'); body.append(L);
    const end = () => { L.classList.add('off'); go(); setTimeout(() => L.remove(), 900); };
    new Promise(r => document.readyState === 'complete' ? r() : addEventListener('load', r)).then(() => setTimeout(end, Math.max(0, 1000 - performance.now())));
    setTimeout(end, 3000);
  }

  // A. Titre d'accueil lettre par lettre, puis lignes successives
  const h1 = $('.hero h1');
  if (h1) {
    h1.setAttribute('aria-label', h1.textContent.trim()); let n = 0;
    $$('span', h1).forEach((w, k) => { w.setAttribute('aria-hidden', 'true'); w.classList.add('w' + (k + 1)); w.innerHTML = [...w.textContent].map(c => `<span class="ch" style="--i:${n++}">${c}</span>`).join(''); });
    $$('.hero-copy>:not(h1)').forEach((e, i) => { e.classList.add('ln'); e.style.setProperty('--d', (.9 + i * .13) + 's'); });
    const hp0 = $('.hero-photo'); if (hp0) { hp0.classList.add('ln'); hp0.style.setProperty('--d', '.6s'); }
  }

  // C. Réseau de particules (accueil et contact), interaction avec la souris
  const net = (host, max) => {
    const c = mk('canvas', 'net'); c.setAttribute('aria-hidden', 'true'); host.prepend(c);
    const x = c.getContext('2d'); let W, H, P = [], on = true; const m = { x: -999, y: -999 };
    const fit = () => { const r = host.getBoundingClientRect(), d = Math.min(devicePixelRatio || 1, 2); W = r.width; H = r.height; c.width = W * d; c.height = H * d; x.setTransform(d, 0, 0, d, 0, 0);
      P = Array.from({ length: Math.min(max, Math.round(W * H / 16000)) }, () => ({ x: Math.random() * W, y: Math.random() * H, vx: (Math.random() - .5) * .35, vy: (Math.random() - .5) * .35 })); };
    const line = (a, b, col) => { x.strokeStyle = col; x.beginPath(); x.moveTo(a.x, a.y); x.lineTo(b.x, b.y); x.stroke(); };
    const draw = () => {
      x.clearRect(0, 0, W, H);
      for (const p of P) { if (!RM) { p.x += p.vx; p.y += p.vy; if (p.x < 0 || p.x > W) p.vx *= -1; if (p.y < 0 || p.y > H) p.vy *= -1;
        const dx = p.x - m.x, dy = p.y - m.y, d = Math.hypot(dx, dy); if (d < 110 && d > 0) { p.x += dx / d * .7; p.y += dy / d * .7; } } }
      P.forEach((a, i) => {
        x.fillStyle = 'rgba(255,201,51,.85)'; x.beginPath(); x.arc(a.x, a.y, 1.8, 0, 6.3); x.fill();
        for (let j = i + 1; j < P.length; j++) { const d = Math.hypot(a.x - P[j].x, a.y - P[j].y); if (d < 130) line(a, P[j], `rgba(90,140,255,${.5 * (1 - d / 130)})`); }
        const dm = Math.hypot(a.x - m.x, a.y - m.y); if (dm < 150) line(a, m, `rgba(255,201,51,${.6 * (1 - dm / 150)})`);
      });
    };
    fit(); draw();
    if (!RM) { (function loop() { if (on && !document.hidden) draw(); requestAnimationFrame(loop); })(); }
    new ResizeObserver(() => { fit(); draw(); }).observe(host);
    new IntersectionObserver(e => on = e[0].isIntersecting).observe(host);
    if (FINE) { host.addEventListener('pointermove', e => { const r = host.getBoundingClientRect(); m.x = e.clientX - r.left; m.y = e.clientY - r.top; }); host.addEventListener('pointerleave', () => m.x = m.y = -999); }
  };
  const MAXP = innerWidth < 700 ? 24 : 64;
  net(hero, MAXP); if ($('#contact')) net($('#contact'), MAXP * .6);

  // B. Arrière-plans à dégradés vivants (EMITECH a des reflets dorés propres)
  $$('.hero,#emitech,#contact').forEach(s => s.prepend(mk('div', 'aurora', '<i></i><i></i><i></i>')));
  const idle = new IntersectionObserver(es => es.forEach(e => e.target.classList.toggle('idle', !e.isIntersecting)));
  $$('.hero,#emitech,#contact').forEach(s => idle.observe(s));

  // D. Portrait flottant : anneaux, particules en orbite, indicateurs
  const hp = $('.hero-photo');
  if (hp) {
    hp.prepend(mk('div', 'rings', '<svg viewBox="0 0 100 100" aria-hidden="true"><circle class="r1" cx="50" cy="50" r="49"/><circle class="r2" cx="50" cy="50" r="43"/></svg><span class="orb o1"><i></i></span><span class="orb o2"><i></i></span>'));
    ['IoT', 'Data', 'Énergie'].forEach((t, i) => hp.append(mk('span', 'tag t' + (i + 1), '<i></i>' + t)));
  }

  // H + I. Inclinaison 3D, reflet, zoom, titre et description au survol
  const tilt = (el, max) => {
    if (!FINE || RM) return;
    el.addEventListener('pointermove', e => { const r = el.getBoundingClientRect(), px = (e.clientX - r.left) / r.width, py = (e.clientY - r.top) / r.height;
      el.style.transform = `perspective(900px) rotateY(${(px - .5) * max * 2}deg) rotateX(${(.5 - py) * max * 2}deg) scale(1.02)`; el.style.setProperty('--gx', px * 100 + '%'); el.style.setProperty('--gy', py * 100 + '%'); });
    el.addEventListener('pointerleave', () => { el.style.transform = ''; });
  };
  const hv = (media, title, desc, hint, cls = '') => {
    const w = mk('div', 'hv ' + cls); media.replaceWith(w);
    w.append(media, mk('i', 'glare'), mk('div', 'ov', `<b>${title}</b>${desc ? `<small>${desc}</small>` : ''}${hint ? `<em>${hint}</em>` : ''}`)); return w;
  };
  $$('#projets-list .card').forEach(c => { const m = c.firstElementChild, b = $('.badge', c); if (m) tilt(hv(m, $('h3', c).textContent, b ? b.textContent : '', m.tagName === 'IMG' ? 'Cliquer pour agrandir' : '', 'tilt'), 6); });
  $$('#photos-list .photo').forEach(f => { const m = f.firstElementChild, [t, ...d] = $('figcaption', f).textContent.split(' : '); hv(m, t, d.join(' : '), m.tagName === 'IMG' ? 'Cliquer pour agrandir' : ''); });
  $$('.sk').forEach(c => tilt(c, 3));

  // E. Boutons magnétiques : ils suivent le curseur dès qu'il s'approche
  if (FINE && !RM) {
    const M = $$('.btn,.tl,#top'); let q = 0;
    addEventListener('pointermove', e => { if (q) return; q = requestAnimationFrame(() => { q = 0; M.forEach(b => {
      const r = b.getBoundingClientRect(), cx = r.left + r.width / 2, cy = r.top + r.height / 2, k = Math.hypot(e.clientX - cx, e.clientY - cy) < Math.max(r.width, r.height) / 2 + 80 ? .32 : 0;
      b.style.setProperty('--mx', (e.clientX - cx) * k + 'px'); b.style.setProperty('--my', (e.clientY - cy) * k + 'px'); }); }); }, { passive: true });
  }

  // J. Indicateurs réels tirés de content.js (aucune statistique inventée)
  const C = window.CONTENT || {};
  const K = [[(C.experiences || []).filter(e => /^stage/i.test(e.texte)).length, 'stages réalisés'], [(C.projets || []).length, 'projets et initiatives présentés'], [$$('.sk').length, 'domaines d’expertise']];
  const h3 = $$('#apropos h3').find(h => /Parcours/.test(h.textContent));
  if (h3) h3.before(mk('div', 'kpis', K.map(([n, l]) => `<div class="kpi"><b data-n="${n}">0</b><span>${l}</span></div>`).join('')));
  const cnt = new IntersectionObserver(es => es.forEach(e => {
    if (!e.isIntersecting) return; cnt.unobserve(e.target); const n = +e.target.dataset.n, t0 = performance.now();
    if (RM) { e.target.textContent = n; return; }
    (function f(t) { const k = Math.min(1, (t - t0) / 1100); e.target.textContent = Math.round(n * (1 - Math.pow(1 - k, 3))); if (k < 1) requestAnimationFrame(f); })(t0);
  }), { threshold: .6 });
  $$('.kpi b').forEach(b => cnt.observe(b));

  // J. Visualisations animées (illustrations, sans chiffres personnels)
  const d = $('.sk.d'), n3 = $('.sk.c');
  if (d) {
    const b = mk('div', 'viz', '<svg viewBox="0 0 200 60" preserveAspectRatio="none" aria-hidden="true"><polyline/></svg><small>Illustration animée</small>'); d.append(b);
    const pl = $('polyline', b); let t = 0; const v = Array.from({ length: 40 }, (_, i) => 30 + 14 * Math.sin(i / 4));
    const paint = () => pl.setAttribute('points', v.map((y, i) => `${(i * 5.1).toFixed(1)},${y.toFixed(1)}`).join(' ')); paint();
    if (!RM) setInterval(() => { if (document.hidden) return; t++; v.shift(); v.push(30 + 14 * Math.sin(t / 4) + 7 * Math.sin(t / 1.7) + (Math.random() - .5) * 6); paint(); }, 140);
  }
  if (n3) {
    const N = [[15, 40], [55, 14], [95, 48], [140, 18], [185, 42], [60, 68], [130, 68]], E = [[0, 1], [1, 2], [2, 3], [3, 4], [2, 5], [2, 6], [5, 0], [6, 4], [1, 3]];
    n3.append(mk('div', 'viz', '<svg viewBox="0 0 200 80" aria-hidden="true">' + E.map(([a, b]) => `<line x1="${N[a][0]}" y1="${N[a][1]}" x2="${N[b][0]}" y2="${N[b][1]}"/>`).join('') + N.map(([x, y], i) => `<circle cx="${x}" cy="${y}" r="3.5" style="animation-delay:${i * .35}s"/>`).join('') + '</svg><small>Illustration animée</small>'));
  }

  // Indicateurs de progression et invitation à défiler
  const bar = mk('div', 'prog'); body.append(bar);
  const cue = mk('a', 'cue', '<span>Découvrir la suite</span><i></i>'); cue.href = '#apropos'; hero.append(cue);

  // G. Parallaxe, chronologies dynamiques et progression du défilement (une seule boucle légère)
  const TL = $$('#parcours,.timeline');
  const PX = RM || innerWidth < 860 ? [] : [['.hero .aurora', .14], ['.hero .rings', -.05], ['.hero-copy', .04], ['.vband .vid', -.05], ['.card .hv', -.06], ['.card>:not(.hv)', .04], ['#emitech .aurora', .12], ['#emitech .brand', -.04], ['#contact .aurora', .12]]
    .flatMap(([s, k]) => $$(s).map(el => ({ el, k, c: el.closest('.card,section,.vband') })));
  const tick = () => {
    const vh = innerHeight;
    bar.style.transform = `scaleX(${Math.min(1, scrollY / ((document.documentElement.scrollHeight - vh) || 1))})`;
    TL.forEach(t => { const r = t.getBoundingClientRect(); t.style.setProperty('--tl', (RM ? 1 : Math.min(1, Math.max(0, (vh * .7 - r.top) / r.height))).toFixed(3));
      [...t.children].forEach(li => li.classList.toggle('on', RM || li.getBoundingClientRect().top < vh * .7)); });
    PX.forEach(({ el, k, c }) => { const r = c.getBoundingClientRect(); if (r.bottom < -150 || r.top > vh + 150) return; el.style.translate = `0 ${((r.top + r.height / 2 - vh / 2) * k).toFixed(1)}px`; });
  };
  let q = 0; addEventListener('scroll', () => q || (q = requestAnimationFrame(() => { q = 0; tick(); })), { passive: true }); addEventListener('resize', tick); tick();

  // F. Révélations variées au défilement (la fonction remplace l'apparition uniforme de render.js)
  const io = new IntersectionObserver(es => es.forEach(e => { if (!e.isIntersecting) return; io.unobserve(e.target); e.target.classList.add('is-in'); setTimeout(() => e.target.removeAttribute('data-r'), 2200); }), { threshold: .12, rootMargin: '0px 0px -6% 0px' });
  if (!RM) {
    const ab = $('#apropos .split>div:last-child>p');
    if (ab) { ab.innerHTML = ab.textContent.split(' ').map((w, i) => `<span class="wd" style="--i:${i}">${w}</span>`).join(' '); ab.dataset.r = 'words'; io.observe(ab); }
    const seen = new Set([ab]);
    [['h2', 'clip'], ['#apropos .split>div:last-child>p:nth-of-type(2),.chips,.kpi', 'up'], ['.sk', 'up'], ['#parcours li,.rows li', 'left'], ['.card .hv', 'wipe'], ['.card>:not(.hv)', 'right'], ['.photo', 'zoom'],
      ['.cols>div', 'up'], ['.timeline li', 'left'], ['.vid', 'zoom'], ['.socials li', 'right'], ['form', 'up'], ['.brand>*', 'up']]
      .forEach(([s, v]) => $$(s).forEach((el, i) => { if (seen.has(el)) return; seen.add(el); el.classList.remove('rv'); el.dataset.r = v; el.style.setProperty('--d', (i % 4) * .09 + 's'); io.observe(el); }));
  }
})();
