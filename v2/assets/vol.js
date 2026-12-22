/* Fly Caucasus : la page est un vol. Aucune librairie. Sans ce fichier, ou en « animations réduites », la page reste complète. */
(function () {
  var R = document.documentElement;
  var $ = function (s, c) { return (c || document).querySelector(s); }, $$ = function (s, c) { return [].slice.call((c || document).querySelectorAll(s)); };
  var lim = function (v, a, b) { return v < a ? a : v > b ? b : v; };
  var pas = function (a, b, v) { v = lim((v - a) / (b - a), 0, 1); return v * v * (3 - 2 * v); };

  /* bouton rond : seulement quand aucun bouton de contact n'est à l'écran */
  var fab = $('.fab'), vus = new Set();
  if (fab && 'IntersectionObserver' in window) {
    var oeil = new IntersectionObserver(function (l) {
      l.forEach(function (e) { e.isIntersecting ? vus.add(e.target) : vus.delete(e.target); });
      fab.classList.toggle('vu', !vus.size && scrollY > innerHeight * .8);
    }, { threshold: .2 });
    $$('.btn,.contact .tel').forEach(function (b) { oeil.observe(b); });
    addEventListener('scroll', function () { fab.classList.toggle('vu', !vus.size && scrollY > innerHeight * .8); }, { passive: true });
  }
  if (!R.classList.contains('pret')) { $$('video[data-src]').forEach(function (v) { v.removeAttribute('data-src'); }); return; }

  /* souris et doigt */
  var tx = 0, ty = 0, mx = 0, my = 0;
  addEventListener('pointermove', function (e) { tx = e.clientX / innerWidth * 2 - 1; ty = e.clientY / innerHeight * 2 - 1; }, { passive: true });

  /* ---------- l'ouverture ---------- */
  var vol = $('.vol');
  if (vol) (function () {
    var cadre = $('.cadre', vol), ciel = $('.l-ciel', vol), loin = $('.l-loin', vol), pente = $('.l-pente', vol), aile = $('.aile', vol), titre = $('.titre', vol), dit = $('.dit', vol), blanc = $('.blanc', vol), suite = $('.suite', vol);
    var base = aile.getAttribute('src').replace('aile.webp', ''), T = [[960, 480], [960, 560], [860, 560], [1100, 420]];
    var mots = $$('span', dit), W, H, U, portrait;
    /* nuages posés : [image, plan, x, y, largeur (part de l'écran au repos), profondeur] */
    var N = [[2, 0, .27, .47, .18, 7], [0, 0, .60, .43, .14, 8], [3, 0, .92, .50, .24, 6.5],
      [1, 1, .68, .86, .38, 3.6], [0, 1, 1.02, .79, .36, 3.2], [3, 1, .38, .93, .36, 3],
      [2, 2, .02, 1.00, .74, 1.5], [0, 2, .56, 1.07, .90, 1.3], [1, 2, 1.04, 1.01, .78, 1.6]
    ].map(function (n) { return { i: n[0], p: n[1], X: (n[2] - .5) * n[5], Y: (n[3] - .5) * n[5], S: n[4] * n[5], z: n[5] }; });
    /* nuages traversés : au début (derrière nous une fois posés), puis en montant */
    [[1, -.44, .16, .85, -.7], [3, .46, -.10, .95, -1.4], [0, -.40, -.24, .8, -2.2], [2, .34, .30, 1, -3], [1, -.52, .22, 1.1, -3.9], [0, .58, .04, 1.1, -4.7]]
      .forEach(function (n) { N.push({ i: n[0], p: 2, X: n[1], Y: n[2], S: n[3], z: n[4], deb: 1 }); });
    [[2, -1.0, .5, 3.4, 9], [1, 1.2, -.4, 3.2, 10], [0, -.5, -.8, 3.2, 11], [3, .7, .8, 4.2, 12], [2, .1, .1, 4, 13]]
      .forEach(function (n) { N.push({ i: n[0], p: 2, X: n[1], Y: n[2], S: n[3], z: n[4], fin: 1 }); });
    var plans = $$('.plan', vol);
    N.forEach(function (n, k) {
      var m = new Image(); m.src = base + 'nuage' + n.i + '.webp'; m.alt = ''; m.decoding = 'async'; m.width = T[n.i][0]; m.height = T[n.i][1];
      m.style.width = (innerWidth < 700 ? 420 : 760) + 'px'; m.style.height = 'auto'; m.style.opacity = 0; n.l = innerWidth < 700 ? 420 : 760; n.r = T[n.i][1] / T[n.i][0]; n.k = k; n.m = m; plans[n.p].appendChild(m);
    });
    function taille() { W = cadre.clientWidth; H = cadre.clientHeight; portrait = W / H < 1.2; U = Math.max(W, H * .78); }
    taille(); addEventListener('resize', taille);
    var t0 = 0, brume = $('.brume', vol), p = 0, marche = false, visible = true;
    function boucle(now) {
      if (!visible || document.hidden) { marche = false; return; }
      var t = t0 ? (now - t0) / 1000 : 0, a = 1 - Math.pow(1 - lim(t / 5, 0, 1), 3.4), r = vol.getBoundingClientRect();
      var c = lim(-r.top / Math.max(1, r.height - H), 0, 1); p += (c - p) * (Math.abs(c - p) > .3 ? 1 : .22);
      brume.style.opacity = (1 - pas(.05, 2.4, t)).toFixed(3);
      mx += (tx - mx) * .05; my += (ty - my) * .05;
      var monte = pas(.02, .62, p), sort = lim((p - .50) / .50, 0, 1), cam = -5.6 * (1 - a) + 12 * Math.pow(sort, 1.5);
      ciel.style.transform = 'translate3d(' + (-mx * 9) + 'px,' + (-my * 6 + monte * H * .05) + 'px,0) scale(' + (1 + .10 * (1 - a) + .10 * p) + ')';
      loin.style.transform = 'translate3d(' + (-mx * 15) + 'px,' + (-my * 8 + H * (.12 * (1 - a) + .60 * monte)) + 'px,0) scale(' + (1 + .06 * (1 - a)) + ')';
      pente.style.transform = 'translate3d(' + (-mx * 28) + 'px,' + (-my * 14 + H * (.34 * (1 - a) + .72 * monte)) + 'px,0) scale(' + (1 + .20 * (1 - a)) + ')';
      N.forEach(function (n) {
        var z = n.z - cam, m = n.m; if (portrait && n.p === 0) z = 99;
        if (z < .16 || z > 15) { if (n.o !== 0) { m.style.opacity = 0; n.o = 0; } return; }
        var o = lim((z - .2) / .75, 0, 1) * lim((15 - z) / 3, 0, 1) * (n.fin ? pas(.42, .62, p) : 1) * (n.deb && a >= 1 ? 0 : 1);
        if (o < .01) { if (n.o !== 0) { m.style.opacity = 0; n.o = 0; } return; }
        var d = Math.sin(t * .11 + n.k * 1.9) * .05, l = n.S / z * U, x = W * (.5 + (n.X + d - mx * .035) / z) - l / 2, y = H * (.5 + (n.Y - my * .02) / z) - l * n.r / 2 + (n.deb || n.fin ? 0 : H * .34 * monte / Math.sqrt(z));
        m.style.transform = 'translate3d(' + x.toFixed(1) + 'px,' + y.toFixed(1) + 'px,0) scale(' + (l / n.l).toFixed(4) + ')'; m.style.opacity = o.toFixed(3); n.o = o;
      });
      /* le parapente : arrive de tout près, se pose dans le ciel, puis entre dans le nuage */
      var e = 1 - Math.pow(1 - lim((t - .1) / 4.6, 0, 1), 2.7), q = 1 - e, s = pas(.62, .92, p), vit = lim(c - p, -.2, .2);
      var gx = q * q * W * .34 + 2 * q * e * -W * .30, gy = q * q * H * .95 + 2 * q * e * H * .02;
      gx += e * (Math.sin(t * .52) * (portrait ? 9 : 17) + mx * (portrait ? 14 : 34)); gy += e * (Math.sin(t * .83) * (portrait ? 7 : 12) + my * 16) + H * (portrait ? .02 : .10) * pas(.1, .6, p) - s * H * .20;
      gx -= s * W * (portrait ? .10 : .16);
      var rot = -20 * q * e * 2 + 9 * q + e * (Math.sin(t * .52 + .7) * 3.2 + mx * 7) + vit * 40;
      aile.style.transform = 'translate3d(' + gx.toFixed(1) + 'px,' + gy.toFixed(1) + 'px,0) rotate(' + rot.toFixed(2) + 'deg) scale(' + (1 + 2.5 * q * q + (portrait ? 0 : .22) * pas(.05, .6, p) - 1.0 * s).toFixed(3) + ')';
      aile.style.opacity = (1 - pas(.76, .90, p)).toFixed(3);
      var f = pas(.08, .27, p); titre.style.opacity = 1 - f; titre.style.transform = 'translate3d(0,' + (-p * H * .85).toFixed(1) + 'px,0)'; titre.style.pointerEvents = f > .6 ? 'none' : ''; suite.style.opacity = 1 - pas(.01, .06, p);
      var part = pas(.68, .79, p); dit.style.opacity = p > .18 ? 1 - part : 0; dit.style.transform = 'translate3d(0,calc(-50% + ' + ((.5 - lim((p - .26) / .5, 0, 1)) * H * .10).toFixed(1) + 'px),0)';
      var av = lim((p - .22) / .22, 0, 1) * (mots.length + 3); mots.forEach(function (m, k) { var v = lim((av - k) / 3, 0, 1); m.style.opacity = v; m.style.transform = 'translateY(' + ((1 - v) * 22).toFixed(1) + 'px)'; });
      blanc.style.opacity = (.26 * pas(.24, .44, p) + .60 * pas(.80, 1, p)).toFixed(3);
      requestAnimationFrame(boucle);
    }
    function lance() { if (!marche) { marche = true; requestAnimationFrame(boucle); } }
    new IntersectionObserver(function (l) { visible = l[0].isIntersecting; if (visible) lance(); }).observe(vol);
    document.addEventListener('visibilitychange', function () { if (!document.hidden) lance(); }); lance();
    /* l'horloge du vol part quand les images sont prêtes, 2,5 s au plus tard */
    var part0 = function () { if (!t0) t0 = performance.now(); };
    Promise.all([ciel, loin, pente, aile].map(function (i) { return i.decode ? i.decode().catch(function () {}) : 0; })).then(part0); setTimeout(part0, 2500);
  })();

  /* ---------- quatre vols : photo, altitude ---------- */
  var fl = $('.fl');
  if (fl) (function () {
    var L = $$('.fl-l li', fl), V = $$('.v', fl), b = $('.alti b', fl), n = $('.alt-n', fl), ici = -1, avant = [500, 800], anim;
    var nombres = function (s) { return (s.replace(/[\u2060]/g, '').match(/\d[\d,]*/g) || []).map(function (x) { return +x.replace(/,/g, ''); }); };
    var virgule = /\d,\d/.test(fl.textContent);
    function ecrit(v) { v = Math.round(v / 10) * 10; return virgule ? String(v).replace(/(\d)(\d{3})$/, '$1,$2') : String(v); }
    function va(k) {
      if (k === ici) return; ici = k;
      L.forEach(function (l, i) { l.classList.toggle('ici', i === k); }); V.forEach(function (v, i) { v.classList.toggle('on', i === k); });
      b.style.bottom = L[k].dataset.alt + '%'; cancelAnimationFrame(anim);
      var lib = L[k].dataset.lib, but = nombres(lib); if (but.length < 2) { n.textContent = lib; avant = [3000, 3000]; return; }
      var de = avant.slice(), t0 = performance.now(), unite = /м/.test(lib) ? '\u00a0м' : '\u00a0m'; avant = but;
      (function tour(t) { var e = lim((t - t0) / 1200, 0, 1); e = 1 - Math.pow(1 - e, 3); n.textContent = ecrit(de[0] + (but[0] - de[0]) * e) + '–' + ecrit(de[1] + (but[1] - de[1]) * e) + unite; if (e < 1) anim = requestAnimationFrame(tour); })(t0);
    }
    function lit() {
      var r = fl.getBoundingClientRect(); if (r.bottom < 0 || r.top > innerHeight) return;
      var y = innerHeight * (innerWidth <= 900 ? .70 : .50), k = 0; L.forEach(function (l, i) { if (l.getBoundingClientRect().top < y) k = i; }); va(k);
    }
    addEventListener('scroll', lit, { passive: true }); addEventListener('resize', lit); va(0); lit();
  })();

  /* ---------- film : la vignette s'ouvre ; passagers et parapente du pied suivent le défilement ---------- */
  var fb = $('.film-btn'), vid = fb && $('video', fb), sm = $('.film .smiles'), pose = $('.pose'), prevu = false;
  function defile() {
    prevu = false; var h = innerHeight, r;
    if (fb && fb.isConnected) {
      r = fb.getBoundingClientRect();
      if (r.top < h && r.bottom > 0) { var o = 1 - pas(0, 1, (h - r.top) / Math.min(h, r.height * 1.05)), g = innerWidth < 700; vid.style.setProperty('--c', (o * (g ? 10 : 12)).toFixed(2) + '%'); vid.style.setProperty('--c2', (o * (g ? 9 : 22)).toFixed(2) + '%'); vid.style.setProperty('--r', (o * 34).toFixed(1) + 'px'); vid.style.setProperty('--z', (1 + .10 * o).toFixed(3)); }
    }
    if (sm && innerWidth > 640) { r = sm.getBoundingClientRect(); if (r.top < h && r.bottom > 0) sm.style.transform = 'translate3d(' + ((r.top + r.height / 2 - h / 2) / h * 5).toFixed(2) + 'vw,0,0)'; }
    if (pose) { r = pose.parentElement.getBoundingClientRect(); if (r.top < h && r.bottom > -50) { var d = 1 - lim((h - r.top) / (h * .85), 0, 1); d = d * d; pose.style.transform = 'translate3d(' + (-d * innerWidth * .20).toFixed(1) + 'px,' + (-d * h * .06).toFixed(1) + 'px,0) rotate(' + (d * 16 - 3).toFixed(1) + 'deg) scale(' + (1 + d * .2).toFixed(3) + ')'; } }
  }
  addEventListener('scroll', function () { if (!prevu) { prevu = true; requestAnimationFrame(defile); } }, { passive: true }); addEventListener('resize', defile); defile();
  if (vid) new IntersectionObserver(function (l) {
    if (l[0].isIntersecting) { if (vid.dataset.src) { vid.src = vid.dataset.src; vid.removeAttribute('data-src'); } var j = vid.play(); if (j) j.catch(function () {}); } else if (vid.src) vid.pause();
  }, { rootMargin: '300px 0px' }).observe(fb);

  /* ---------- arrivées : seulement ce qui est encore sous l'écran ---------- */
  var arr = new IntersectionObserver(function (l) { l.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('la'); arr.unobserve(e.target); } }); }, { rootMargin: '0px 0px -7% 0px' });
  $$('main h2,.lead,.intro p,.places figure img,.places li,.tour img,.t-box>p,.t-box dl,.flight>img,.flight>div,.weather>img,.weather .wrap>div,.day dl>div,.road li,.p-list li,tbody tr,.p-tour li,.school img,.smiles img,.co-main>*,.co-info>div').forEach(function (e) {
    if (e.getBoundingClientRect().top < innerHeight) return;
    var f = [].indexOf.call(e.parentElement.children, e); if (/^(LI|TR)$/.test(e.tagName) || e.parentElement.matches('.smiles,.day dl')) e.style.setProperty('--d', Math.min(f, 5) * .07 + 's');
    e.classList.add('av'); arr.observe(e);
  });
})();
