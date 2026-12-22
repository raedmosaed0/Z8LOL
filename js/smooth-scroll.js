(function () {
  if (!window.Lenis || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  var lenis = new Lenis({ duration: 1.1, smoothWheel: true });
  window.lenis = lenis;
  function raf(t) {
    lenis.raf(t);
    requestAnimationFrame(raf);
  }
  requestAnimationFrame(raf);
  document.addEventListener('click', function (e) {
    var a = e.target.closest ? e.target.closest('a[href^="#"]') : null;
    if (!a) return;
    var id = a.getAttribute('href');
    if (id === '#') return;
    var el = id.length > 1 ? document.querySelector(id) : document.documentElement;
    if (!el) return;
    e.preventDefault();
    lenis.scrollTo(id.length > 1 ? el : 0, { offset: 0 });
  });
})();
