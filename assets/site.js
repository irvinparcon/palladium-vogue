(function () {
  var head = document.querySelector('.head'), menu = document.querySelector('.menu');
  var solid = function () { head.classList.toggle('is-solid', scrollY > innerHeight - 120); };
  if (document.body.classList.contains('home')) { solid(); addEventListener('scroll', solid, { passive: true }); }
  menu.addEventListener('click', function () {
    var open = head.classList.toggle('is-open');
    menu.setAttribute('aria-expanded', open); menu.textContent = open ? 'Close' : 'Menu';
  });

  var still = matchMedia('(prefers-reduced-motion: reduce)').matches;
  var video = document.querySelector('.hero video'), pause = document.querySelector('.pause');
  if (video) {
    var sync = function () { pause.classList.toggle('is-paused', video.paused); pause.setAttribute('aria-label', video.paused ? 'Play film' : 'Pause film'); };
    video.addEventListener('play', sync); video.addEventListener('pause', sync);
    pause.addEventListener('click', function () { video.paused ? video.play() : video.pause(); });
    if (still) { video.removeAttribute('autoplay'); video.pause(); }
    sync();
  }

  // App screens
  var tabs = [].slice.call(document.querySelectorAll('[role=tab]'));
  var pick = function (t) {
    tabs.forEach(function (x) {
      var on = x === t; x.setAttribute('aria-selected', on); x.tabIndex = on ? 0 : -1;
      document.getElementById(x.getAttribute('aria-controls')).hidden = !on;
    });
  };
  tabs.forEach(function (t, i) {
    t.addEventListener('click', function () { pick(t); });
    t.addEventListener('keydown', function (e) {
      var d = { ArrowDown: 1, ArrowRight: 1, ArrowUp: -1, ArrowLeft: -1 }[e.key]; if (!d) return;
      e.preventDefault(); var n = tabs[(i + d + tabs.length) % tabs.length]; pick(n); n.focus();
    });
  });

  // The phone turns slightly towards the pointer
  var stage = document.querySelector('.stage');
  if (stage && !still && matchMedia('(hover: hover)').matches) {
    var phone = stage.querySelector('.phone'), area = stage.closest('section');
    area.addEventListener('pointermove', function (e) {
      var r = area.getBoundingClientRect();
      phone.style.transform = 'rotateY(' + ((e.clientX - r.left) / r.width - .5) * 20 + 'deg) rotateX(' + (.5 - (e.clientY - r.top) / r.height) * 8 + 'deg)';
    });
    area.addEventListener('pointerleave', function () { phone.style.transform = ''; });
  }

  // Staging only: the form never sends anything
  var form = document.querySelector('.members form');
  if (form) form.addEventListener('submit', function (e) {
    e.preventDefault(); form.querySelector('.note').textContent = 'Member sign-in opens when the app launches.';
  });
})();
