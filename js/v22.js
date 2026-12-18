/* v22 公用：根域跳 www / 英雄区幻灯 / 图片放大 */
(function () {
  var h = location.hostname;
  if (h === 'cdswgg.cn') {
    location.replace('https://www.cdswgg.cn' + location.pathname + location.search + location.hash);
    return;
  }

  /* 首页整幅幻灯 */
  var hero = document.querySelector('.hero2');
  if (hero) {
    var hs = hero.querySelectorAll('.hs'),
      hdots = hero.querySelectorAll('#heroDots i'),
      idxEl = document.getElementById('heroIdx'),
      cur = 0, timer;

    function show(n) {
      cur = (n + hs.length) % hs.length;
      for (var i = 0; i < hs.length; i++) {
        hs[i].classList.toggle('on', i === cur);
        if (hdots[i]) hdots[i].classList.toggle('on', i === cur);
      }
      if (idxEl) idxEl.textContent = ('0' + (cur + 1)).slice(-2) + ' / ' + ('0' + hs.length).slice(-2);
      var img = hs[cur].querySelector('.bg img');
      if (img) { img.style.animation = 'none'; void img.offsetWidth; img.style.animation = ''; }
    }
    function play() { clearInterval(timer); timer = setInterval(function () { show(cur + 1); }, 6000); }
    for (var d = 0; d < hdots.length; d++) {
      (function (d) {
        hdots[d].addEventListener('click', function () { show(d); play(); });
      })(d);
    }
    var pv = document.getElementById('heroPrev'), nx = document.getElementById('heroNext');
    if (pv) pv.addEventListener('click', function () { show(cur - 1); play(); });
    if (nx) nx.addEventListener('click', function () { show(cur + 1); play(); });
    hero.addEventListener('mouseenter', function () { clearInterval(timer); });
    hero.addEventListener('mouseleave', play);
    var sx = null;
    hero.addEventListener('touchstart', function (e) { sx = e.touches[0].clientX; }, { passive: true });
    hero.addEventListener('touchend', function (e) {
      if (sx === null) return;
      var dx = e.changedTouches[0].clientX - sx;
      if (Math.abs(dx) > 46) { show(cur + (dx < 0 ? 1 : -1)); play(); }
      sx = null;
    }, { passive: true });
    play();
  }

  /* 内页整幅幻灯 */
  document.querySelectorAll('.phead').forEach(function (ph) {
    var slides = ph.querySelectorAll('.slide');
    if (slides.length < 2) return;
    var dots = ph.querySelectorAll('.slide-dots i'), i = 0, t;
    function go(n) {
      i = (n + slides.length) % slides.length;
      for (var k = 0; k < slides.length; k++) {
        slides[k].classList.toggle('on', k === i);
        if (dots[k]) dots[k].classList.toggle('on', k === i);
      }
      var img = slides[i].querySelector('img');
      if (img) { img.style.animation = 'none'; void img.offsetWidth; img.style.animation = ''; }
    }
    function play() { clearInterval(t); t = setInterval(function () { go(i + 1); }, 5600); }
    for (var d = 0; d < dots.length; d++) {
      (function (d) { dots[d].addEventListener('click', function () { go(d); play(); }); })(d);
    }
    var pv = ph.querySelector('.pPrev'), nx = ph.querySelector('.pNext');
    if (pv) pv.addEventListener('click', function () { go(i - 1); play(); });
    if (nx) nx.addEventListener('click', function () { go(i + 1); play(); });
    play();
  });

  /* 图片放大 */
  var lb = document.getElementById('lb');
  if (lb) {
    var big = lb.querySelector('img');
    document.querySelectorAll('.grid8 figure, .gal3 figure').forEach(function (f) {
      f.style.cursor = 'zoom-in';
      f.addEventListener('click', function () {
        var img = f.querySelector('img');
        if (!img) return;
        big.src = img.src;
        lb.classList.add('on');
      });
    });
    lb.addEventListener('click', function () { lb.classList.remove('on'); });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape') lb.classList.remove('on'); });
  }
})();
