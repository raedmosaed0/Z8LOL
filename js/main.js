document.getElementById('footName').textContent = CONFIG.name;
document.title = CONFIG.name + ' | Content Creator';
document.getElementById('year').textContent = new Date().getFullYear();
(function () {
  var t = document.getElementById('track'),
    half = '';
  var set = [].map
    .call(document.querySelectorAll('#links a.plat'), function (p) {
      var svg = p.querySelector('.ico svg:not(.ghost-k)'),
        name = p.querySelector('h3');
      if (!svg || !name) return '';
      return (
        '<a class="mi" href="' +
        p.href +
        '" target="_blank" rel="noopener" aria-label="' +
        name.textContent +
        '" data-name="' +
        name.textContent +
        '">' +
        svg.outerHTML +
        '</a>'
      );
    })
    .join('');
  for (var r = 0; r < 10; r++) half += set;
  t.innerHTML = half + half;
  [].forEach.call(t.children, function (a, i) {
    if (i >= set.split('</a>').length - 1) {
      a.tabIndex = -1;
      a.setAttribute('aria-hidden', 'true');
    }
  });
})();
(function () {
  var slug = CONFIG.kick,
    btn = document.getElementById('liveBtn'),
    txt = document.getElementById('liveTxt');
  var lp = document.getElementById('lp'),
    fr = document.getElementById('lpFrame');
  if (!slug) return;
  var api = 'https://kick.com/api/v2/channels/' + slug;
  var SRC = 'https://player.kick.com/' + slug + '?autoplay=true&muted=true';
  document.getElementById('lpTxt').textContent = 'kick.com/' + slug;
  document.getElementById('lpOpen').href = 'https://kick.com/' + slug;
  document.getElementById('pbName').textContent = 'kick.com/' + slug;
  document.getElementById('pbOpen').href = 'https://kick.com/' + slug;
  var ct;
  function openP() {
    clearTimeout(ct);
    if (!fr.getAttribute('src') || fr.getAttribute('src') === 'about:blank') fr.src = SRC;
    lp.classList.add('open');
    lp.setAttribute('aria-hidden', 'false');
  }
  function closeP() {
    if (!lp.classList.contains('open')) return;
    lp.classList.remove('open');
    lp.setAttribute('aria-hidden', 'true');
    clearTimeout(ct);
    ct = setTimeout(function () {
      fr.src = 'about:blank';
    }, 340);
  }
  btn.addEventListener('click', function (e) {
    if (!btn.classList.contains('online')) return;
    e.preventDefault();
    lp.classList.contains('open') ? closeP() : openP();
  });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') closeP();
  });
  document.addEventListener('pointerdown', function (e) {
    if (lp.classList.contains('open') && !lp.contains(e.target) && !btn.contains(e.target))
      closeP();
  });
  var $ = function (id) {
    return document.getElementById(id);
  };
  var fmt = function (n) {
    return n >= 1e6
      ? (n / 1e6).toFixed(1).replace(/\.0$/, '') + 'M'
      : n >= 1e3
        ? (n / 1e3).toFixed(1).replace(/\.0$/, '') + 'K'
        : String(n);
  };
  var FKEY = 'z8lol_kick_followers',
    roadShown = 0,
    roadRaf = 0;
  function saved() {
    try {
      var v = parseInt(localStorage.getItem(FKEY), 10);
      return v > 0 ? v : 0;
    } catch (e) {
      return 0;
    }
  }
  function setRoad(count) {
    var step = CONFIG.followerGoal,
      goal = (Math.floor((count || 0) / step) + 1) * step,
      nf = function (v) {
        return v.toLocaleString('en-US');
      };
    $('rdLabel').textContent = 'Road to ' + (goal >= 1e3 ? goal / 1e3 + 'K' : goal);
    $('rdGoal').textContent = nf(goal);
    if (!count) {
      $('rdNow').textContent = '\u2014';
      $('rdLeft').textContent = '';
      $('rdPct').textContent = '';
      $('rdFill').style.width = '0';
      return;
    }
    var now = Math.round(count),
      pct = Math.max(0, Math.min(100, (now / goal) * 100));
    $('rdLeft').textContent = now >= goal ? 'Goal reached' : nf(goal - now) + ' to go';
    $('rdPct').textContent = (pct >= 10 ? pct.toFixed(0) : pct.toFixed(1)) + '%';
    $('rdBar').setAttribute('aria-valuenow', pct.toFixed(1));
    $('rdFill').style.width = pct + '%';
    cancelAnimationFrame(roadRaf);
    var from = roadShown || now,
      t0 = performance.now(),
      d = now !== from ? 900 : 0;
    (function step(t) {
      var k = d ? Math.min(1, (t - t0) / d) : 1,
        v = Math.round(from + (now - from) * (1 - Math.pow(1 - k, 3)));
      $('rdNow').textContent = nf(v);
      roadShown = v;
      if (k < 1) roadRaf = requestAnimationFrame(step);
    })(t0);
  }
  function setStats(on, j) {
    var f =
      j &&
      (j.followers_count != null
        ? j.followers_count
        : j.followersCount != null
          ? j.followersCount
          : j.user && j.user.followers_count);
    if (typeof f === 'number' && f > 0) {
      try {
        localStorage.setItem(FKEY, String(f));
      } catch (e) {}
      setRoad(f);
    }
    var ls = j && j.livestream,
      v = ls && (ls.viewer_count != null ? ls.viewer_count : ls.viewers);
    $('stLive').classList.toggle('online', on);
    $('stLabel').textContent = on ? 'Viewers' : 'Status';
    $('stSign').textContent = on ? 'ON AIR' : 'Offline';
    var lt = $('stLiveTxt'),
      hasV = on && typeof v === 'number';
    lt.textContent = on ? (hasV ? fmt(v) : 'Live') : 'Offline';
    if (hasV) {
      var sm = document.createElement('small');
      sm.textContent = 'watching';
      lt.appendChild(sm);
    }
  }
  setRoad(saved());
  function setLive(on, j) {
    setStats(on, j);
    if (!on) closeP();
    btn.classList.toggle('online', on);
    btn.tabIndex = on ? 0 : -1;
    btn.setAttribute('aria-disabled', on ? 'false' : 'true');
    txt.textContent = on ? 'Live' : 'Offline';
  }
  async function check() {
    var fresh = encodeURIComponent(api + '?t=' + Date.now());
    var tries = [
      api,
      'https://api.allorigins.win/raw?url=' + fresh,
      'https://corsproxy.io/?' + fresh,
    ];
    for (var i = 0; i < tries.length; i++) {
      try {
        var r = await fetch(tries[i], { cache: 'no-store' });
        if (!r.ok) continue;
        var j = await r.json();
        if (!j || !('livestream' in j)) continue;
        setLive(!!(j.livestream && j.livestream.is_live !== false), j);
        return true;
      } catch (e) {}
    }
    return false;
  }
  (async function () {
    for (var w of [0, 3000, 6000, 12000, 24000]) {
      if (w)
        await new Promise(function (r) {
          setTimeout(r, w);
        });
      if (await check()) break;
    }
  })();
  setInterval(check, 30000);
  document.addEventListener('visibilitychange', function () {
    if (!document.hidden) check();
  });
})();
function countUp(el) {
  var end = +el.dataset.count,
    suf = el.dataset.suffix || '',
    t0 = performance.now(),
    dur = 1400;
  (function step(now) {
    var p = Math.min((now - t0) / dur, 1),
      e = 1 - Math.pow(1 - p, 3);
    el.textContent = Math.round(end * e) + (p === 1 ? suf : '');
    if (p < 1) requestAnimationFrame(step);
  })(t0);
}
var io = new IntersectionObserver(
  function (en) {
    en.forEach(function (e) {
      if (!e.isIntersecting) return;
      e.target.classList.add('in');
      e.target.querySelectorAll('[data-count]').forEach(countUp);
      io.unobserve(e.target);
    });
  },
  { threshold: 0.12 },
);
document.querySelectorAll('.reveal').forEach(function (el) {
  io.observe(el);
});
