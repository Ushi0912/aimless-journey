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
