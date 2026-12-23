// Modo claro/escuro, barra de leitura e textos que surgem ao rolar.
(function () {
  var raiz = document.documentElement;
  var salvo = null; try { salvo = localStorage.getItem('modo'); } catch (e) {}
  if (salvo === 'claro' || (!salvo && window.matchMedia && matchMedia('(prefers-color-scheme: light)').matches)) raiz.dataset.modo = 'claro';
  document.addEventListener('DOMContentLoaded', function () {
    var en = raiz.lang === 'en';
    var b = document.createElement('button');
    b.className = 'modo'; b.type = 'button';
    b.setAttribute('aria-label', en ? 'Toggle light and dark mode' : 'Alternar modo claro e escuro');
    b.innerHTML = '<svg class="lua" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z"/></svg>' +
      '<svg class="sol" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="12" cy="12" r="4.5"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/></svg>';
    b.onclick = function () {
      var claro = raiz.dataset.modo !== 'claro';
      if (claro) raiz.dataset.modo = 'claro'; else delete raiz.dataset.modo;
      try { localStorage.setItem('modo', claro ? 'claro' : 'escuro'); } catch (e) {}
    };
    document.body.appendChild(b);
    var barra = document.querySelector('.progresso');
    if (barra) addEventListener('scroll', function () {
      var h = document.documentElement.scrollHeight - innerHeight;
      barra.style.transform = 'scaleX(' + (h > 0 ? scrollY / h : 0) + ')';
    }, { passive: true });
    if ('IntersectionObserver' in window) {
      var io = new IntersectionObserver(function (es) { es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('on'); io.unobserve(e.target); } }); }, { threshold: .12 });
      document.querySelectorAll('.rev').forEach(function (el) { io.observe(el); });
    } else document.querySelectorAll('.rev').forEach(function (el) { el.classList.add('on'); });
  });
})();
