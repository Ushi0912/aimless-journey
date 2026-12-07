// 入口チェック（入ったことがなければ入口ページへ）
if (!location.pathname.endsWith('index.html') && !location.pathname.endsWith('/')) {
  if (sessionStorage.getItem('entered') !== 'yes') {
    location.replace('index.html');
  }
}
// 画像の保存をしにくくする工夫（右クリック・長押し・ドラッグを無効化）
document.addEventListener('contextmenu', function (e) {
  if (e.target.closest('img, .cell, .big, .protected')) e.preventDefault();
});
document.addEventListener('dragstart', function (e) {
  if (e.target.closest('img, .cell, .big, .protected')) e.preventDefault();
});

// スクロールでふわっと表示
document.addEventListener('DOMContentLoaded', function () {
  var els = document.querySelectorAll('header.site, h2.sec, .wrap > p, .wrap > ul, .panel > p, .panel > ul, .card, footer.site, .grid .cell');
  if (!('IntersectionObserver' in window)) return;
  var io = new IntersectionObserver(function (entries) {
    entries.forEach(function (en) {
      if (en.isIntersecting) {
        en.target.classList.add('in'); io.unobserve(en.target);
        setTimeout(function () { en.target.style.transitionDelay = ''; }, 1000);
      }
    });
  }, { threshold: 0.08, rootMargin: '0px 0px -4% 0px' });
  els.forEach(function (el) { el.classList.add('rv'); io.observe(el); });
  document.querySelectorAll('.grid').forEach(function (g) {
    g.querySelectorAll('.cell').forEach(function (c, i) {
      c.style.transitionDelay = Math.min(i, 11) * 45 + 'ms';
    });
  });
});
