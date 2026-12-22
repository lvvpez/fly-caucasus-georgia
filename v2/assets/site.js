document.querySelectorAll('.film-btn').forEach(function (b) {
  b.addEventListener('click', function () {
    var f = document.createElement('iframe');
    f.src = 'https://www.youtube-nocookie.com/embed/' + b.dataset.yt + '?autoplay=1&rel=0';
    f.allow = 'autoplay; encrypted-media; picture-in-picture'; f.allowFullscreen = true; f.title = b.getAttribute('aria-label');
    b.replaceWith(f);
  });
});
var d = document.querySelector('.burger');
if (d) d.addEventListener('click', function (e) { if (e.target.closest('nav a')) d.open = false; });
