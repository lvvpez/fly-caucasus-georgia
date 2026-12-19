/* Fly Caucasus : altimètre (la jauge, à l'envers : on descend vers l'atterrissage) + vidéo YouTube au clic */
(function () {
  var g = document.querySelector('.gauge');
  if (g) {
    var v = g.querySelector('.val'), max = +g.dataset.max || 3000;
    function alt() {
      var m = document.body.scrollHeight - window.innerHeight, p = m > 0 ? Math.min(1, window.scrollY / m) : 0;
      if (v) v.textContent = Math.round((1 - p) * max / 10) * 10 + ' m';
    }
    window.addEventListener('scroll', alt, { passive: true }); alt();
  }
  document.querySelectorAll('.film-btn').forEach(function (b) {
    b.addEventListener('click', function () {
      var f = document.createElement('iframe');
      f.src = 'https://www.youtube-nocookie.com/embed/' + b.dataset.yt + '?autoplay=1&rel=0';
      f.allow = 'autoplay; encrypted-media; picture-in-picture'; f.allowFullscreen = true; f.title = b.getAttribute('aria-label');
      b.replaceWith(f);
    });
  });
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    document.querySelectorAll('.hero video').forEach(function (vd) { vd.removeAttribute('autoplay'); vd.pause(); });
  }
})();
