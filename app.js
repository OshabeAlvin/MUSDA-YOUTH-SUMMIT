/* MUSDA Youth Summit — app logic. You normally edit data.js, not this file. */
(function () {
  'use strict';

  var S = window.SUMMIT;
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var VIEWS = ['read', 'moments', 'truthpath', 'programme', 'register', 'venue', 'share'];
  var TITLES = { read: 'Read', moments: 'Moments', truthpath: 'Truth Path', programme: 'Programme', register: 'Register', venue: 'Venue', share: 'Share' };
  var DAYS = S.days.length;

  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }
  function store(key, val) {
    try {
      if (val === undefined) return localStorage.getItem(key);
      localStorage.setItem(key, val);
    } catch (e) { return null; }
  }

  /* ---------- Fill text from data.js ---------- */
  $$('[data-bind]').forEach(function (el) {
    var v = S[el.getAttribute('data-bind')];
    if (v != null) el.textContent = v;
  });
  $('#mapBtn').href = S.mapLink || '#';

  /* ---------- Which day is it? ---------- */
  function parseDate(str) {
    if (!str) return null;
    var p = str.split('-').map(Number);
    return new Date(p[0], p[1] - 1, p[2]);
  }
  function today() {
    var start = parseDate(S.startDate);
    if (!start) return { idx: 0, state: 'unset' };
    var now = new Date(); now.setHours(0, 0, 0, 0);
    var diff = Math.round((now - start) / 864e5);
    if (diff < 0) return { idx: 0, state: 'before', days: -diff };
    if (diff > DAYS - 1) return { idx: DAYS - 1, state: 'after' };
    return { idx: diff, state: 'live' };
  }
  function dateLabel(i) {
    var start = parseDate(S.startDate);
    if (!start) return '';
    var d = new Date(start.getFullYear(), start.getMonth(), start.getDate() + i);
    return d.toLocaleDateString('en-GB', { weekday: 'long', day: 'numeric', month: 'long' });
  }

  /* ---------- READ: the daily quote ---------- */
  var current = today().idx;

  function renderRead() {
    var q = S.quotes[current % S.quotes.length];
    $('#dayLabel').textContent = 'Day ' + (current + 1) + ' of ' + DAYS;
    $('#dayDate').textContent = dateLabel(current);
    $('#qText').textContent = q.text;
    $('#qSource').textContent = q.source;
    $('#prevDay').disabled = current === 0;
    $('#nextDay').disabled = current === DAYS - 1;
    var card = $('.quote-card');
    card.style.animation = 'none'; void card.offsetWidth; card.style.animation = 'rise .5s ease both';
  }
  $('#prevDay').addEventListener('click', function () { if (current > 0) { current--; renderRead(); } });
  $('#nextDay').addEventListener('click', function () { if (current < DAYS - 1) { current++; renderRead(); } });

  function renderTonight() {
    var t = today(), box = $('#tonight'), d = S.days[t.idx];
    var label = t.state === 'live' ? 'Tonight' : t.state === 'after' ? 'Final evening' : t.state === 'before' ? 'Starts in ' + t.days + (t.days === 1 ? ' day' : ' days') : 'Evening 1';
    box.innerHTML =
      '<div class="t-label">' + esc(label) + '</div>' +
      '<div class="t-topic">' + esc(d.topic) + '</div>' +
      '<div class="t-meta">' + esc(S.speaker.name) + ' &middot; ' + esc(S.time) + '<br>' + esc(S.venue) + '</div>';
  }

  function shareText(text, url) {
    if (navigator.share) {
      return navigator.share({ title: 'MUSDA Youth Summit', text: text, url: url }).catch(function (e) {
        if (e && e.name === 'AbortError') return;
        window.open('https://wa.me/?text=' + encodeURIComponent(text + ' ' + url), '_blank', 'noopener');
      });
    }
    window.open('https://wa.me/?text=' + encodeURIComponent(text + ' ' + url), '_blank', 'noopener');
  }
  $('#shareQuote').addEventListener('click', function () {
    var q = S.quotes[current % S.quotes.length];
    shareText('“' + q.text + '” — ' + q.source, location.href.split('#')[0]);
  });

  /* ---------- MOMENTS ---------- */
  var moments = (S.moments || []).slice().sort(function (a, b) { return a.day - b.day; });

  function ytThumb(id) { return 'https://i.ytimg.com/vi/' + encodeURIComponent(id) + '/hqdefault.jpg'; }
  function thumbHTML(m) {
    if (m.file) {
      return '<video preload="metadata" muted playsinline tabindex="-1"' + (m.poster ? ' poster="' + esc(m.poster) + '"' : '') +
        ' src="' + esc(m.file) + '#t=0.1"></video>';
    }
    return '<img loading="lazy" alt="" src="' + ytThumb(m.youtube) + '">';
  }

  function renderMoments() {
    var wrap = $('#momentsList');
    if (!moments.length) {
      var q = S.quotes[today().idx % S.quotes.length];
      wrap.innerHTML =
        '<div class="m-empty glass">' +
        '<div class="e-icon">&#10022;</div>' +
        '<h3>Moments are coming</h3>' +
        '<p>Photos and videos from each evening of the summit will appear here.</p>' +
        '<div class="m-quote">&ldquo;' + esc(q.text) + '&rdquo;<cite>' + esc(q.source) + '</cite></div>' +
        '</div>';
      return;
    }
    var html = '';
    for (var d = 1; d <= DAYS; d++) {
      var items = [];
      moments.forEach(function (m, i) { if (m.day === d) items.push({ m: m, i: i }); });
      if (!items.length) continue;
      var q2 = S.quotes[(d - 1) % S.quotes.length];
      html += '<section class="m-day"><h3>Day ' + d + '</h3>' +
        '<p class="m-quote">&ldquo;' + esc(q2.text) + '&rdquo;</p><div class="m-grid">';
      items.forEach(function (it) {
        var m = it.m;
        if (m.type === 'video') {
          html += '<button class="m-item" data-i="' + it.i + '" aria-label="Play video' + (m.caption ? ': ' + esc(m.caption) : '') + '">' +
            thumbHTML(m) +
            '<span class="play"><span><svg viewBox="0 0 24 24" width="22" height="22" fill="currentColor"><path d="M8 5v14l11-7z"/></svg></span></span></button>';
        } else {
          html += '<button class="m-item" data-i="' + it.i + '" aria-label="Open photo' + (m.caption ? ': ' + esc(m.caption) : '') + '">' +
            '<img loading="lazy" alt="' + esc(m.caption || 'Summit photo') + '" src="' + esc(m.src) + '"></button>';
        }
      });
      html += '</div></section>';
    }
    wrap.innerHTML = html;
  }

  function renderMomentsCard() {
    var photos = moments.filter(function (m) { return m.type !== 'video'; });
    var videos = moments.length - photos.length;
    if (photos.length) {
      $('#mcBg').style.backgroundImage = 'url("' + photos[photos.length - 1].src.replace(/"/g, '%22') + '")';
    }
    if (moments.length) {
      var parts = [];
      if (photos.length) parts.push(photos.length + (photos.length === 1 ? ' photo' : ' photos'));
      if (videos) parts.push(videos + (videos === 1 ? ' video' : ' videos'));
      var c = $('#mcCount'); c.textContent = parts.join(' · '); c.hidden = false;
    }
  }

  /* Lightbox */
  var lb = $('#lightbox'), lbIndex = 0, lbList = moments;
  function openLb(list, i) {
    lbList = list; lbIndex = i;
    var m = list[i], stage = $('#lbStage');
    if (m.type === 'video' && m.file) {
      stage.innerHTML = '<video controls autoplay playsinline src="' + esc(m.file) + '"></video>';
    } else if (m.type === 'video') {
      stage.innerHTML = '<iframe allow="accelerometer; autoplay; encrypted-media; picture-in-picture; fullscreen" allowfullscreen title="Video" src="https://www.youtube-nocookie.com/embed/' + encodeURIComponent(m.youtube) + '?autoplay=1&rel=0"></iframe>';
    } else {
      stage.innerHTML = '<img alt="' + esc(m.caption || '') + '" src="' + esc(m.src) + '">';
    }
    $('#lbCap').textContent = m.caption || '';
    $('#lbPrev').hidden = $('#lbNext').hidden = list.length < 2;
    lb.hidden = false;
    document.body.style.overflow = 'hidden';
    $('#lbClose').focus();
  }
  function closeLb() {
    lb.hidden = true; $('#lbStage').innerHTML = '';
    document.body.style.overflow = '';
  }
  function stepLb(n) { openLb(lbList, (lbIndex + n + lbList.length) % lbList.length); }
  $('#momentsList').addEventListener('click', function (e) {
    var b = e.target.closest('.m-item'); if (b) openLb(moments, Number(b.getAttribute('data-i')));
  });
  $('#lbClose').addEventListener('click', closeLb);
  $('#lbPrev').addEventListener('click', function () { stepLb(-1); });
  $('#lbNext').addEventListener('click', function () { stepLb(1); });
  lb.addEventListener('click', function (e) { if (e.target === lb) closeLb(); });

  /* ---------- TRUTH PATH ---------- */
  var tpVideos = [];
  function renderTruthPath() {
    var T = S.truthPath || {};
    $('#tpIntro').textContent = T.intro || '';
    $('#tpIntro').hidden = !T.intro;

    var lit = T.literature || [];
    $('#tpLit').innerHTML = lit.length ? lit.map(function (l) {
      var btns = '';
      if (l.link) btns += '<a class="btn ghost" target="_blank" rel="noopener" href="' + esc(l.link) + '">' + esc(l.button || 'Open website') + '</a>';
      if (l.phone) btns += '<a class="btn ghost" href="tel:' + esc(String(l.phone).replace(/[^\d+]/g, '')) + '">Call ' + esc(l.phone) + '</a>';
      return '<article class="tp-card glass">' +
        (l.place ? '<div class="tp-place">' + esc(l.place) + '</div>' : '') +
        '<h4>' + esc(l.title) + '</h4>' +
        (l.text ? '<p>' + esc(l.text) + '</p>' : '') +
        (l.address ? '<div class="tp-addr">&#128205; ' + esc(l.address) + '</div>' : '') +
        (btns ? '<div class="tp-btns">' + btns + '</div>' : '') + '</article>';
    }).join('') : '<div class="notice glass"><p>Places to get literature will be listed here.</p></div>';

    tpVideos = (T.videos || []).map(function (v) { return { type: 'video', youtube: v.youtube, file: v.file, caption: v.title, note: v.note, poster: v.poster }; });
    var box = $('#tpVideos');
    if (!tpVideos.length) { box.innerHTML = '<div class="notice glass"><p>Videos will be added here soon.</p></div>'; return; }
    box.innerHTML = '<div class="tp-videos">' + tpVideos.map(function (v, i) {
      return '<button class="tp-video" data-t="' + i + '" aria-label="Play ' + esc(v.caption) + '">' +
        '<span class="tp-thumb">' + thumbHTML(v) +
        '<span class="play"><span><svg viewBox="0 0 24 24" width="22" height="22" fill="currentColor"><path d="M8 5v14l11-7z"/></svg></span></span></span>' +
        '<span class="tp-vt">' + esc(v.caption) + '</span>' + (v.note ? '<span class="tp-vn">' + esc(v.note) + '</span>' : '') + '</button>';
    }).join('') + '</div>';
  }
  $('#tpVideos').addEventListener('click', function (e) {
    var b = e.target.closest('.tp-video'); if (b) openLb(tpVideos, Number(b.getAttribute('data-t')));
  });

  /* ---------- PROGRAMME ---------- */
  function initials(name) {
    return name.split(/\s+/).filter(Boolean).slice(0, 2).map(function (w) { return w[0]; }).join('').toUpperCase() || 'M';
  }
  function renderProgramme() {
    var sp = S.speaker, box = $('#speakerCard');
    box.innerHTML =
      '<img class="sp-photo" alt="' + esc(sp.name) + '" src="' + esc(sp.photo) + '">' +
      '<div><div class="sp-label">Speaker</div><div class="sp-name">' + esc(sp.name) + '</div>' +
      '<div class="sp-title">' + esc(sp.title) + '</div><p class="sp-bio">' + esc(sp.bio) + '</p></div>';
    var img = $('.sp-photo', box);
    img.addEventListener('error', function () {
      var d = document.createElement('div');
      d.className = 'sp-photo sp-initials'; d.textContent = initials(sp.name);
      img.replaceWith(d);
    });
    var t = today(), html = '';
    S.days.forEach(function (d, i) {
      var isToday = t.state === 'live' && t.idx === i;
      var dl = dateLabel(i);
      html += '<li class="day-item' + (isToday ? ' today' : '') + '">' +
        '<div class="d-num"><small>Day</small><b>' + (i + 1) + '</b></div>' +
        '<div class="d-info"><div class="d-topic">' + esc(d.topic) + (isToday ? '<span class="badge">Tonight</span>' : '') + '</div>' +
        '<div class="d-meta">' + (dl ? esc(dl) + ' &middot; ' : '') + esc(S.time) + '</div></div></li>';
    });
    $('#dayList').innerHTML = html;
  }

  /* ---------- REGISTER ---------- */
  function renderRegister() {
    var form = $('#regForm'), soon = $('#regSoon'), done = $('#regDone');
    var who = store('musda-registered');
    if (who) {
      $('#regDoneTitle').textContent = 'You’re registered, ' + who.split(' ')[0] + '!';
      done.hidden = false; form.hidden = true; soon.hidden = true; return;
    }
    done.hidden = true;
    if (!S.registerEndpoint) { soon.hidden = false; form.hidden = true; }
    else { soon.hidden = true; form.hidden = false; }
  }
  $('#regForm').addEventListener('submit', function (e) {
    e.preventDefault();
    var f = e.target, err = $('#regError'), btn = $('#regSubmit');
    var name = f.name.value.trim(), phone = f.phone.value.trim();
    err.hidden = true;
    if (name.length < 3) { err.textContent = 'Please enter your full name.'; err.hidden = false; return; }
    if (phone.replace(/\D/g, '').length < 9) { err.textContent = 'Please enter a valid phone number.'; err.hidden = false; return; }
    if (!f.consent.checked) { err.textContent = 'Please tick the box to agree.'; err.hidden = false; return; }
    btn.disabled = true; btn.textContent = 'Sending…';
    var body = new URLSearchParams({ name: name, phone: phone, course: f.course.value.trim(), year: f.year.value, church: f.church.value.trim() });
    fetch(S.registerEndpoint, { method: 'POST', mode: 'no-cors', body: body })
      .then(function () { store('musda-registered', name); renderRegister(); })
      .catch(function () {
        err.textContent = 'Could not send. Check your internet and try again.'; err.hidden = false;
        btn.disabled = false; btn.textContent = 'Register me';
      });
  });

  /* ---------- SHARE / INSTALL ---------- */
  var deferred = null;
  var inviteText = 'Join us at the Makerere SDA Youth Summit — ' + S.dates + ', ' + S.time + ' at ' + S.venue + '. Come see the truth!';
  function msg(t) { var m = $('#shareMsg'); m.textContent = t; m.hidden = false; setTimeout(function () { m.hidden = true; }, 2500); }
  $('#inviteBtn').addEventListener('click', function () { shareText(inviteText, location.href.split('#')[0]); });
  $('#copyBtn').addEventListener('click', function () {
    var url = location.href.split('#')[0];
    if (navigator.clipboard) navigator.clipboard.writeText(url).then(function () { msg('Link copied'); }, function () { msg(url); });
    else msg(url);
  });
  window.addEventListener('beforeinstallprompt', function (e) {
    e.preventDefault(); deferred = e; $('#installBtn').hidden = false;
  });
  $('#installBtn').addEventListener('click', function () {
    if (!deferred) return;
    deferred.prompt(); deferred.userChoice.then(function () { deferred = null; $('#installBtn').hidden = true; });
  });
  if (/iphone|ipad|ipod/i.test(navigator.userAgent) && !window.navigator.standalone) $('#installHint').hidden = false;

  /* ---------- Side menu ---------- */
  var drawer = $('#drawer'), scrim = $('#scrim'), menuBtn = $('#menuBtn');
  function openMenu() {
    drawer.classList.add('open'); scrim.classList.add('open');
    menuBtn.setAttribute('aria-expanded', 'true');
    setTimeout(function () { var a = $('.d-link.active', drawer) || $('.d-link', drawer); if (a) a.focus(); }, 60);
  }
  function closeMenu(focusBtn) {
    drawer.classList.remove('open'); scrim.classList.remove('open');
    menuBtn.setAttribute('aria-expanded', 'false');
    if (focusBtn) menuBtn.focus();
  }
  menuBtn.addEventListener('click', openMenu);
  $('#drawerClose').addEventListener('click', function () { closeMenu(true); });
  scrim.addEventListener('click', function () { closeMenu(true); });
  $$('.d-link, .d-back', drawer).forEach(function (a) { a.addEventListener('click', function () { closeMenu(false); }); });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') {
      if (!lb.hidden) closeLb();
      else if (drawer.classList.contains('open')) closeMenu(true);
    }
    if (!lb.hidden && lbList.length > 1) {
      if (e.key === 'ArrowLeft') stepLb(-1);
      if (e.key === 'ArrowRight') stepLb(1);
    }
  });

  /* ---------- Router ---------- */
  function route() {
    var name = location.hash.replace(/^#\/?/, '') || 'home';
    var landing = $('#landing'), app = $('#app');
    if (VIEWS.indexOf(name) === -1) {
      document.body.dataset.mode = 'landing';
      landing.hidden = false; app.hidden = true;
      closeMenu(false);
      window.scrollTo(0, 0);
      return;
    }
    document.body.dataset.mode = 'app';
    landing.hidden = true; app.hidden = false;
    $$('.view').forEach(function (v) { v.classList.toggle('active', v.getAttribute('data-view') === name); });
    $$('.d-link').forEach(function (a) { a.classList.toggle('active', a.getAttribute('data-link') === name); });
    $('#topTitle').textContent = TITLES[name];
    if (name === 'read') renderRead();
    window.scrollTo(0, 0);
  }
  window.addEventListener('hashchange', route);

  /* ---------- Start ---------- */
  renderTonight(); renderMoments(); renderMomentsCard(); renderTruthPath(); renderProgramme(); renderRegister();
  route();

  if ('serviceWorker' in navigator && /^https?:$/.test(location.protocol)) {
    window.addEventListener('load', function () { navigator.serviceWorker.register('sw.js').catch(function () {}); });
  }
})();
