// 招待の鍵は、アドレスの # から後ろにある(ここまでは、ページの置き場所に送られない)。鍵から iCloud の参加用のリンクを組み立てる
(function () {
  function show() {
    var key = location.hash.slice(1);
    var ready = /^[A-Za-z0-9_-]{8,}$/.test(key);
    var open = document.getElementById('open');
    if (ready) open.href = 'https://www.icloud.com/share/' + key;
    open.hidden = !ready;
    document.getElementById('broken').hidden = ready;
  }
  addEventListener('hashchange', show);
  show();
})();
