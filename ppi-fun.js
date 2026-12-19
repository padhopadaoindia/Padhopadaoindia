/* =====================================================================
   Padhopadao India – "Fun layer" for students
   XP points, levels, daily streak, badges, Mera Progress, confetti,
   and a mobile bottom menu. Sab data student ke browser me hi save hota hai.
   Is file ko hatane se website pehle jaisi ho jaati hai.
   ===================================================================== */
(function () {
  'use strict';
  var KEY = 'ppiFun';
  var GOAL = 30; // daily XP goal
  var RM = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------- language ---------- */
  function L() { try { return (window.S && typeof S.l === 'number') ? S.l : 0 } catch (e) { return 0 } }
  function t(a) { return a[L()] || a[0] }
  var TX = {
    hi: ['Namaste! 👋', 'नमस्ते! 👋', 'Hello! 👋'],
    lvl: ['Level', 'लेवल', 'Level'],
    xp: ['XP', 'XP', 'XP'],
    next: ['Agle level tak', 'अगले लेवल तक', 'To next level'],
    goal: ['Aaj ka goal', 'आज का गोल', 'Today’s goal'],
    goalDone: ['Goal poora! 🎉', 'गोल पूरा! 🎉', 'Goal done! 🎉'],
    streak: ['din ki streak', 'दिन की स्ट्रीक', 'day streak'],
    best: ['Best', 'बेस्ट', 'Best'],
    prog: ['Mera Progress', 'मेरा प्रोग्रेस', 'My Progress'],
    open: ['Mera Progress dekho', 'मेरा प्रोग्रेस देखो', 'See my progress'],
    play: ['Quiz khelo +XP', 'क्विज़ खेलो +XP', 'Play quiz +XP'],
    ok: ['Sahi jawab', 'सही जवाब', 'Correct answers'],
    acc: ['Accuracy', 'सटीकता', 'Accuracy'],
    les: ['Lessons padhe', 'पढ़े गए लेसन', 'Lessons read'],
    exp: ['Sections dekhe', 'देखे गए सेक्शन', 'Sections explored'],
    week: ['Pichhle 7 din', 'पिछले 7 दिन', 'Last 7 days'],
    badges: ['Badges', 'बैज', 'Badges'],
    locked: ['Abhi locked', 'अभी लॉक्ड', 'Locked'],
    close: ['Band karo', 'बंद करो', 'Close'],
    tipT: ['XP kaise milega?', 'XP कैसे मिलेंगे?', 'How to earn XP?'],
    tip: ['Sahi jawab +10 (lagatar sahi par bonus) · Galat jawab bhi +2 · Naya lesson +5 · Naya section +3 · Roz aane par +5',
      'सही जवाब +10 (लगातार सही पर बोनस) · गलत जवाब भी +2 · नया लेसन +5 · नया सेक्शन +3 · रोज़ आने पर +5',
      'Correct answer +10 (bonus for a streak) · Wrong answer still +2 · New lesson +5 · New section +3 · Daily visit +5'],
    lvlUp: ['Level up! 🚀', 'लेवल अप! 🚀', 'Level up! 🚀'],
    badge: ['Naya badge!', 'नया बैज!', 'New badge!'],
    combo: ['lagatar sahi!', 'लगातार सही!', 'in a row!'],
    more: ['Aur', 'और', 'More'],
    allSec: ['Saare sections', 'सारे सेक्शन', 'All sections'],
    saved: ['Progress sirf is phone/browser me save hota hai.', 'प्रोग्रेस सिर्फ इस फोन/ब्राउज़र में सेव होता है।', 'Progress is saved only on this phone/browser.']
  };
  var LEVELS = [
    [0, 'Beginner', '🌱'], [50, 'Learner', '📘'], [150, 'Inspector', '🔍'], [300, 'Analyst', '📊'],
    [500, 'Quality Engineer', '⚙️'], [800, 'Green Belt', '🟢'], [1200, 'Black Belt', '⚫'],
    [1700, 'Master Black Belt', '🥋'], [2300, 'Quality Guru', '🧠'], [3000, 'Quality Legend', '👑']
  ];
  var BADGES = [
    ['first', '🎯', ['Pehla sahi jawab', 'पहला सही जवाब', 'First correct answer'], function (d) { return d.ok >= 1 }],
    ['ok10', '✅', ['10 sahi jawab', '10 सही जवाब', '10 correct answers'], function (d) { return d.ok >= 10 }],
    ['ok50', '🏅', ['50 sahi jawab', '50 सही जवाब', '50 correct answers'], function (d) { return d.ok >= 50 }],
    ['combo5', '⚡', ['5 lagatar sahi', '5 लगातार सही', '5 correct in a row'], function (d) { return d.bestCombo >= 5 }],
    ['streak3', '🔥', ['3 din ki streak', '3 दिन की स्ट्रीक', '3-day streak'], function (d) { return d.best >= 3 }],
    ['streak7', '🌟', ['7 din ki streak', '7 दिन की स्ट्रीक', '7-day streak'], function (d) { return d.best >= 7 }],
    ['les5', '📖', ['5 lessons padhe', '5 लेसन पढ़े', '5 lessons read'], function (d) { return Object.keys(d.les).length >= 5 }],
    ['explorer', '🧭', ['8 sections dekhe', '8 सेक्शन देखे', '8 sections explored'], function (d) { return Object.keys(d.tabs).length >= 8 }],
    ['goal', '🏆', ['Daily goal poora', 'डेली गोल पूरा', 'Daily goal reached'], function (d) { return d.goalHit }]
  ];

  /* ---------- storage ---------- */
  function today(off) { var d = new Date(); if (off) d.setDate(d.getDate() + off); return d.getFullYear() + '-' + ('0' + (d.getMonth() + 1)).slice(-2) + '-' + ('0' + d.getDate()).slice(-2) }
  var D = { xp: 0, days: {}, streak: 0, best: 0, last: '', ok: 0, tot: 0, combo: 0, bestCombo: 0, les: {}, tabs: {}, got: {}, goalHit: false };
  try { var raw = JSON.parse(localStorage.getItem(KEY) || 'null'); if (raw && typeof raw === 'object') for (var k in raw) D[k] = raw[k] } catch (e) { }
  function save() { try { localStorage.setItem(KEY, JSON.stringify(D)) } catch (e) { } }

  function levelOf(xp) { var i = 0; while (i < LEVELS.length - 1 && xp >= LEVELS[i + 1][0]) i++; return i }
  function todayXP() { return D.days[today()] || 0 }

  /* ---------- XP engine ---------- */
  function addXP(n, x, y) {
    var before = levelOf(D.xp);
    D.xp += n; D.days[today()] = todayXP() + n;
    // keep only last 30 days
    var ks = Object.keys(D.days).sort(); while (ks.length > 30) delete D.days[ks.shift()];
    var goalNow = todayXP() >= GOAL && todayXP() - n < GOAL;
    if (goalNow) D.goalHit = true;
    save();
    float('+' + n + ' XP', x, y);
    var after = levelOf(D.xp);
    if (after > before) { celebrate(t(TX.lvlUp), LEVELS[after][2] + ' ' + LEVELS[after][1], true) }
    else if (goalNow) { celebrate(t(TX.goalDone), todayXP() + ' / ' + GOAL + ' XP', true) }
    checkBadges();
    paint();
  }
  function checkBadges() {
    BADGES.forEach(function (b) {
      if (!D.got[b[0]] && b[3](D)) { D.got[b[0]] = today(); save(); setTimeout(function () { celebrate(t(TX.badge), b[1] + ' ' + t(b[2]), true) }, 900) }
    })
  }
  function visit() {
    var td = today();
    if (D.last === td) return;
    D.streak = (D.last === today(-1)) ? D.streak + 1 : 1;
    if (D.streak > D.best) D.best = D.streak;
    D.last = td; save();
    setTimeout(function () { addXP(5) }, 1200);
  }

  /* ---------- UI helpers ---------- */
  window.ppiAddXP = function (n) { try { addXP(n) } catch (e) { } };
  function el(tag, cls, html) { var e = document.createElement(tag); if (cls) e.className = cls; if (html != null) e.innerHTML = html; return e }
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c] }) }

  function float(txt, x, y) {
    var f = el('div', 'fx-float no-print', esc(txt));
    if (x == null) { x = window.innerWidth / 2; y = window.innerHeight * 0.4 }
    f.style.left = x + 'px'; f.style.top = y + 'px';
    document.body.appendChild(f); setTimeout(function () { f.remove() }, 1300);
  }
  var queue = [], busy = false;
  function celebrate(title, sub, conf) { queue.push([title, sub, conf]); if (!busy) nextToast() }
  function nextToast() {
    var q = queue.shift(); if (!q) { busy = false; return } busy = true;
    var tt = el('div', 'fx-toast no-print', '<b>' + esc(q[0]) + '</b><span>' + esc(q[1]) + '</span>');
    tt.setAttribute('role', 'status');
    document.body.appendChild(tt);
    if (q[2]) confetti(window.innerWidth / 2, window.innerHeight * 0.3, 90);
    setTimeout(function () { tt.classList.add('out'); setTimeout(function () { tt.remove(); nextToast() }, 380) }, 2400);
  }

  /* ---------- confetti (no library) ---------- */
  var cv, cx, parts = [], raf = 0;
  function confetti(x, y, n) {
    if (RM) return;
    if (!cv) { cv = el('canvas', 'fx-cv no-print'); document.body.appendChild(cv); cx = cv.getContext('2d') }
    cv.width = window.innerWidth; cv.height = window.innerHeight;
    var cols = ['#2f8a1f', '#f4b400', '#0b78b0', '#cf2f35', '#8b3fc2', '#ff7a00'];
    for (var i = 0; i < n; i++) {
      var a = Math.random() * Math.PI * 2, s = 3 + Math.random() * 7;
      parts.push({ x: x, y: y, vx: Math.cos(a) * s, vy: Math.sin(a) * s - 4, r: 4 + Math.random() * 5, c: cols[i % cols.length], rot: Math.random() * 6, life: 70 + Math.random() * 30 });
    }
    if (!raf) raf = requestAnimationFrame(step);
  }
  function step() {
    cx.clearRect(0, 0, cv.width, cv.height);
    parts = parts.filter(function (p) { return p.life > 0 });
    parts.forEach(function (p) {
      p.vy += 0.25; p.vx *= 0.99; p.x += p.vx; p.y += p.vy; p.rot += 0.2; p.life--;
      cx.save(); cx.translate(p.x, p.y); cx.rotate(p.rot); cx.globalAlpha = Math.min(1, p.life / 30);
      cx.fillStyle = p.c; cx.fillRect(-p.r / 2, -p.r / 4, p.r, p.r / 2); cx.restore();
    });
    raf = parts.length ? requestAnimationFrame(step) : (cx.clearRect(0, 0, cv.width, cv.height), 0);
  }

  /* ---------- header chip ---------- */
  var chip;
  function makeChip() {
    var plan = document.getElementById('plan'); if (!plan || chip) return;
    chip = el('button', 'fx-chip no-print'); chip.type = 'button';
    chip.addEventListener('click', openProg);
    plan.parentNode.insertBefore(chip, plan);
  }

  /* ---------- home card ---------- */
  function homeCard() {
    var lv = levelOf(D.xp), cur = LEVELS[lv], nx = LEVELS[lv + 1];
    var pct = nx ? Math.round((D.xp - cur[0]) / (nx[0] - cur[0]) * 100) : 100;
    var g = Math.min(100, Math.round(todayXP() / GOAL * 100));
    return '<div class="fx-hc-top"><div class="fx-ring" style="--p:' + g + '"><div><b>' + Math.min(todayXP(), GOAL) + '</b><small>/' + GOAL + '</small></div></div>' +
      '<div class="fx-hc-mid"><div class="fx-hc-hi">' + t(TX.hi) + '</div>' +
      '<div class="fx-hc-lv">' + cur[2] + ' ' + t(TX.lvl) + ' ' + (lv + 1) + ' · <b>' + cur[1] + '</b></div>' +
      '<div class="fx-bar"><i style="width:' + pct + '%"></i></div>' +
      '<div class="fx-hc-sub">' + D.xp + ' XP' + (nx ? ' · ' + t(TX.next) + ': ' + (nx[0] - D.xp) + ' XP' : '') + '</div></div></div>' +
      '<div class="fx-hc-row"><span class="fx-pill fire">🔥 ' + D.streak + ' ' + t(TX.streak) + '</span><span class="fx-pill">' + (g >= 100 ? t(TX.goalDone) : '🎯 ' + t(TX.goal) + ': ' + GOAL + ' XP') + '</span><span class="fx-pill">🏅 ' + Object.keys(D.got).length + '/' + BADGES.length + '</span></div>' +
      '<div class="fx-hc-btns"><button class="btn" type="button" data-fx="quiz">🧠 ' + t(TX.play) + '</button><button class="btn alt" type="button" data-fx="prog">⭐ ' + t(TX.open) + '</button></div>';
  }
  function ensureHome() {
    var p5 = document.getElementById('p5'); if (!p5 || p5.hidden) return;
    var c = p5.querySelector('.fx-home');
    if (!c) {
      c = el('div', 'c2 fx-home no-print');
      var hero = p5.querySelector('.hero');
      if (hero && hero.parentNode === p5) hero.insertAdjacentElement('afterend', c); else p5.insertBefore(c, p5.firstChild);
    }
    c.innerHTML = homeCard();
  }
  function paint() {
    if (chip) chip.innerHTML = '<span>🔥' + D.streak + '</span><span>⭐' + D.xp + '</span>';
    ensureHome();
    var m = document.querySelector('.fx-ov'); if (m && !m.hidden) fillProg(m.querySelector('.fx-dlg'));
  }

  /* ---------- progress modal ---------- */
  function fillProg(box) {
    var lv = levelOf(D.xp), cur = LEVELS[lv], nx = LEVELS[lv + 1];
    var pct = nx ? Math.round((D.xp - cur[0]) / (nx[0] - cur[0]) * 100) : 100;
    var acc = D.tot ? Math.round(D.ok / D.tot * 100) : 0;
    var wk = [], mx = GOAL, dn = t([['Ravi', 'Som', 'Mangal', 'Budh', 'Guru', 'Shukra', 'Shani'], ['रवि', 'सोम', 'मंगल', 'बुध', 'गुरु', 'शुक्र', 'शनि'], ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat']]);
    for (var i = -6; i <= 0; i++) { var k = today(i), v = D.days[k] || 0; if (v > mx) mx = v; var dd = new Date(); dd.setDate(dd.getDate() + i); wk.push([v, dn[dd.getDay()], i === 0]) }
    box.innerHTML = '<div class="fx-dh"><h2>⭐ ' + t(TX.prog) + '</h2><button class="fx-x" type="button" data-fx="close" aria-label="' + esc(t(TX.close)) + '">✕</button></div>' +
      '<div class="fx-lvcard"><div class="fx-lvic">' + cur[2] + '</div><div style="flex:1"><div class="fx-lvn">' + t(TX.lvl) + ' ' + (lv + 1) + ' · ' + cur[1] + '</div><div class="fx-bar big"><i style="width:' + pct + '%"></i></div><div class="fx-hc-sub">' + D.xp + ' XP' + (nx ? ' · ' + t(TX.next) + ' (' + nx[2] + ' ' + nx[1] + '): ' + (nx[0] - D.xp) + ' XP' : '') + '</div></div></div>' +
      '<div class="fx-tiles">' +
      '<div><b>🔥 ' + D.streak + '</b><span>' + t(TX.streak) + ' · ' + t(TX.best) + ' ' + D.best + '</span></div>' +
      '<div><b>✅ ' + D.ok + '</b><span>' + t(TX.ok) + '</span></div>' +
      '<div><b>🎯 ' + acc + '%</b><span>' + t(TX.acc) + '</span></div>' +
      '<div><b>📖 ' + Object.keys(D.les).length + '</b><span>' + t(TX.les) + '</span></div>' +
      '</div>' +
      '<h3 class="fx-h3">📅 ' + t(TX.week) + '</h3><div class="fx-week">' + wk.map(function (w) { return '<div class="' + (w[2] ? 'now' : '') + '"><i style="height:' + Math.max(4, Math.round(w[0] / mx * 100)) + '%" class="' + (w[0] >= GOAL ? 'hit' : '') + '"></i><small>' + w[0] + '</small><span>' + w[1] + '</span></div>' }).join('') + '</div>' +
      '<h3 class="fx-h3">🏅 ' + t(TX.badges) + ' (' + Object.keys(D.got).length + '/' + BADGES.length + ')</h3><div class="fx-badges">' +
      BADGES.map(function (b) { var g = D.got[b[0]]; return '<div class="' + (g ? 'on' : '') + '" title="' + esc(t(b[2])) + '"><span>' + (g ? b[1] : '🔒') + '</span><small>' + esc(t(b[2])) + '</small></div>' }).join('') + '</div>' +
      '<div class="fx-tip"><b>💡 ' + t(TX.tipT) + '</b><br>' + t(TX.tip) + '</div>' +
      '<p class="fx-note">' + t(TX.saved) + '</p>';
  }
  function openProg() {
    var ov = document.querySelector('.fx-ov');
    if (!ov) {
      ov = el('div', 'fx-ov no-print'); ov.setAttribute('role', 'dialog'); ov.setAttribute('aria-modal', 'true');
      ov.appendChild(el('div', 'fx-dlg'));
      ov.addEventListener('click', function (e) { if (e.target === ov || e.target.closest('[data-fx=close]')) closeProg() });
      document.body.appendChild(ov);
    }
    closeSheet();
    fillProg(ov.querySelector('.fx-dlg')); ov.hidden = false; document.body.classList.add('fx-lock');
    var x = ov.querySelector('.fx-x'); if (x) x.focus();
  }
  function closeProg() { var ov = document.querySelector('.fx-ov'); if (ov) ov.hidden = true; document.body.classList.remove('fx-lock') }
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') { closeProg(); closeSheet() } });

  /* ---------- tab helpers ---------- */
  function goTab(n) {
    var b = document.querySelector('#tabs button[data-t="' + n + '"]');
    if (b) { b.click(); window.scrollTo({ top: 0, behavior: RM ? 'auto' : 'smooth' }) }
  }
  function curTab() { var b = document.querySelector('#tabs button[aria-pressed="true"]'); return b ? +b.dataset.t : 5 }
  function tabLabel(n) { var b = document.querySelector('#tabs button[data-t="' + n + '"]'); return b ? b.textContent.trim() : '' }

  /* ---------- mobile bottom nav ---------- */
  var NAV = [[5, '🏠', 'Home'], [10, '📚', 'Seekho'], [18, '🏆', 'Practice'], [2, '🧰', 'Tools']];
  var nav, sheet;
  function makeNav() {
    nav = el('nav', 'fx-nav no-print'); nav.setAttribute('aria-label', 'Quick menu');
    document.body.appendChild(nav);
    nav.addEventListener('click', function (e) {
      var b = e.target.closest('button'); if (!b) return;
      if (b.dataset.more) { sheet && !sheet.hidden ? closeSheet() : openSheet(); return }
      closeSheet(); goTab(+b.dataset.t);
    });
    document.body.classList.add('fx-hasnav');
  }
  function paintNav() {
    if (!nav) return; var c = curTab(), inNav = NAV.some(function (x) { return x[0] === c });
    nav.innerHTML = NAV.map(function (x) {
      var lb = x[0] === 10 ? t(['Library', 'लाइब्रेरी', 'Library']) : (tabLabel(x[0]).replace(/^\S+\s*/, '') || x[2]);
      var ic = (window.ppiIcon && document.documentElement.getAttribute('data-th') === 'pro') ? window.ppiIcon(x[0], 23) : x[1];
      return '<button type="button" data-t="' + x[0] + '" aria-current="' + (c === x[0] ? 'page' : 'false') + '"><span>' + ic + '</span><small>' + esc(lb) + '</small></button>'
    }).join('') + '<button type="button" data-more="1" aria-current="' + (!inNav ? 'page' : 'false') + '"><span>' + ((window.ppiIcon && document.documentElement.getAttribute('data-th') === 'pro') ? '<svg class="ic" width="23" height="23" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 6h16M4 12h16M4 18h16"/></svg>' : '☰') + '</span><small>' + t(TX.more) + '</small></button>';
  }
  window.ppiPaintNav = function () { paintNav() };
  function openSheet() {
    if (!sheet) {
      sheet = el('div', 'fx-sheet no-print'); sheet.hidden = true; document.body.appendChild(sheet);
      sheet.addEventListener('click', function (e) {
        if (e.target === sheet) { closeSheet(); return }
        var b = e.target.closest('button'); if (!b) return;
        if (b.dataset.fx === 'prog') { openProg(); return }
        if (b.dataset.fx === 'langs') { openLangs(); return }
        if (b.dataset.fx === 'yt') { closeSheet(); window.open(YT, '_blank', 'noopener'); return }
        closeSheet(); goTab(+b.dataset.t);
      });
    }
    var bs = [].slice.call(document.querySelectorAll('#tabs button'));
    sheet.innerHTML = '<div class="fx-sh"><div class="fx-grab"></div><h3>' + t(TX.allSec) + '</h3><div class="fx-shg">' +
      '<button type="button" data-fx="prog" class="star"><span>⭐</span>' + t(TX.prog) + '</button>' +
      '<button type="button" data-fx="yt" class="yt"><span>' + YT_ICON + '</span>YouTube</button>' +
      '<button type="button" data-fx="langs" class="star"><span>🌐</span>' + t(LT.btn).replace('🌐 ', '') + '</button>' +
      bs.map(function (b) { var s = b.textContent.trim(), m = s.match(/^(\S+)\s+(.*)$/); return '<button type="button" data-t="' + b.dataset.t + '"' + (b.getAttribute('aria-pressed') === 'true' ? ' class="on"' : '') + '><span>' + esc(m ? m[1] : '•') + '</span>' + esc(m ? m[2] : s) + '</button>' }).join('') +
      '</div></div>';
    sheet.hidden = false;
  }
  function closeSheet() { if (sheet) sheet.hidden = true }

  /* ---------- watch answers & navigation ---------- */
  var ANS = ['k', 'nlq', 'iqk'];
  document.addEventListener('click', function (e) {
    var fx = e.target.closest('[data-fx]');
    if (fx && !e.target.closest('.fx-ov,.fx-sheet')) {
      if (fx.dataset.fx === 'prog') openProg(); else if (fx.dataset.fx === 'quiz') goTab(1);
      return;
    }
    var b = e.target.closest('button.opt');
    if (b && !b.disabled) {
      var panel = b.closest('.wrap > div[id^="p"]'); if (!panel) return;
      var attr = null; ANS.forEach(function (a) { if (b.dataset[a] !== undefined && attr === null) attr = a });
      if (attr === null) return;
      var val = b.dataset[attr], r = b.getBoundingClientRect(), x = r.left + r.width / 2, y = r.top;
      var dn = 'data-' + attr.replace(/[A-Z]/g, function (c) { return '-' + c.toLowerCase() });
      setTimeout(function () {
        var nb = panel.querySelector('button.opt[' + dn + '="' + val + '"]'); if (!nb) return;
        if (nb.classList.contains('ok')) {
          D.ok++; D.tot++; D.combo++; if (D.combo > D.bestCombo) D.bestCombo = D.combo;
          var bonus = Math.min(10, (D.combo - 1) * 2);
          if (!RM) confetti(x, y, 28);
          nb.classList.add('fx-pop');
          if (D.combo >= 3) setTimeout(function () { float('🔥 ' + D.combo + ' ' + t(TX.combo), x, y - 40) }, 350);
          addXP(10 + bonus, x, y);
        } else if (nb.classList.contains('bad')) {
          D.tot++; D.combo = 0; nb.classList.add('fx-shake'); addXP(2, x, y);
        }
      }, 60);
      return;
    }
    var ls = e.target.closest('[data-nll]');
    if (ls) { var id = ls.dataset.nll; if (!D.les[id]) { D.les[id] = 1; var rr = ls.getBoundingClientRect(); setTimeout(function () { addXP(5, rr.left + rr.width / 2, Math.max(80, rr.top)) }, 100) } }
  }, true);

  var lastTab = null;
  function onTabs() {
    var c = curTab();
    if (c !== lastTab) {
      if (lastTab !== null) {
        var p = document.getElementById('p' + c); if (p && !RM) { p.classList.remove('fx-enter'); void p.offsetWidth; p.classList.add('fx-enter') }
        if (!D.tabs[c]) { D.tabs[c] = 1; addXP(3) }
      } else if (!D.tabs[c]) { D.tabs[c] = 1; save() }
      lastTab = c;
    }
    paintNav(); paint();
  }

  /* ---------- visitor counter (footer) ----------
     Free counting service: countapi.mileshilliard.com
     Ek browser session me sirf ek baar +1 hota hai (refresh se count nahi badhta). */
  var VC_KEY = 'padhopadaoindia_com_visits', VC_API = 'https://countapi.mileshilliard.com/api/v1/';
  var VT = { a: ['👀 Ab tak', '👀 अब तक', '👀 So far'], b: ['visits', 'विज़िट', 'visits'], c: ['Dhanyavaad aane ke liye! 🙏', 'आने के लिए धन्यवाद! 🙏', 'Thanks for visiting! 🙏'] };
  var vcCount = null, vcImg = null;
  function vcPaint() {
    var ft = document.getElementById('ft'); if (!ft) return;
    var box = ft.querySelector('.fx-vc');
    if (vcCount === null && !vcImg) { if (box) box.remove(); return }
    if (!box) { box = el('div', 'fx-vc'); ft.appendChild(box) }
    if (vcCount !== null) box.innerHTML = '<span>' + t(VT.a) + '</span><b>' + vcCount.toLocaleString('en-IN') + '</b><span>' + t(VT.b) + '</span><small>' + t(VT.c) + '</small>';
    else box.innerHTML = '<span>' + t(VT.a) + '</span><img alt="visits" height="20" src="' + vcImg + '"><small>' + t(VT.c) + '</small>';
  }
  function vcStart() {
    var first = true;
    try { first = !sessionStorage.getItem('ppiVc'); sessionStorage.setItem('ppiVc', '1') } catch (e) { }
    var act = first ? 'hit/' : 'get/';
    fetch(VC_API + act + VC_KEY, { cache: 'no-store' }).then(function (r) { if (!r.ok) throw 0; return r.json() }).then(function (j) {
      var n = parseInt(j.value, 10); if (isNaN(n)) throw 0; vcCount = n; vcPaint();
    }).catch(function () {
      // agar JSON na mile to badge image se dikhao (isme CORS ki zarurat nahi)
      // (hit request server tak pahunch chuki hoti hai, isliye yahan sirf 'get' – double count nahi)
      vcImg = VC_API + 'get/' + VC_KEY + '/shield?text=visits&bgcolor=2f8a1f&style=flat'; vcPaint();
    });
    var ft = document.getElementById('ft');
    if (ft) new MutationObserver(function () { if (!ft.querySelector('.fx-vc')) vcPaint() }).observe(ft, { childList: true });
    document.getElementById('lang') && document.getElementById('lang').addEventListener('click', function () { setTimeout(vcPaint, 50) });
  }

  /* ---------- Indian languages (Google Translate) ----------
     Website ko Google Translate ke through kisi bhi Indian bhasha me kholta hai.
     Translate ke liye site pehle English me set hoti hai (sabse achha translation). */
  var SITE = 'www.padhopadaoindia.com';
  var INL = [
    ['bn', 'বাংলা', 'Bengali'], ['mr', 'मराठी', 'Marathi'], ['te', 'తెలుగు', 'Telugu'],
    ['ta', 'தமிழ்', 'Tamil'], ['gu', 'ગુજરાતી', 'Gujarati'], ['ur', 'اردو', 'Urdu'], ['kn', 'ಕನ್ನಡ', 'Kannada'],
    ['or', 'ଓଡ଼ିଆ', 'Odia'], ['ml', 'മലയാളം', 'Malayalam'], ['pa', 'ਪੰਜਾਬੀ', 'Punjabi'], ['as', 'অসমীয়া', 'Assamese'],
    ['mai', 'मैथिली', 'Maithili'], ['mni-Mtei', 'ꯃꯩꯇꯩꯂꯣꯟ', 'Manipuri (Meitei)'], ['bho', 'भोजपुरी', 'Bhojpuri'],
    ['sa', 'संस्कृतम्', 'Sanskrit'], ['ne', 'नेपाली', 'Nepali'], ['gom', 'कोंकणी', 'Konkani'], ['doi', 'डोगरी', 'Dogri'],
    ['sd', 'سنڌي', 'Sindhi'], ['lus', 'Mizo ṭawng', 'Mizo'],
    ['brx', 'बड़ो', 'Bodo'], ['sat-Latn', 'Santali', 'Santali'], ['tcy', 'ತುಳು', 'Tulu'], ['kha', 'Khasi', 'Khasi'],
    ['trp', 'Kokborok', 'Kokborok'], ['awa', 'अवधी', 'Awadhi'], ['mwr', 'मारवाड़ी', 'Marwadi']
  ];
  var LT = {
    btn: ['🌐 Aur bhashayein', '🌐 और भाषाएँ', '🌐 More languages'],
    h: ['Apni bhasha chuno', 'अपनी भाषा चुनें', 'Choose your language'],
    note: ['Ye translation Google Translate se automatic hota hai. Technical shabdon me kabhi-kabhi galti ho sakti hai.',
      'यह अनुवाद Google Translate से अपने-आप होता है। तकनीकी शब्दों में कभी-कभी गलती हो सकती है।',
      'Translation is done automatically by Google Translate. Technical words may sometimes be imperfect.'],
    orig: ['↩ Original website (Hinglish / हिन्दी / English)', '↩ मूल वेबसाइट (Hinglish / हिन्दी / English)', '↩ Original website (Hinglish / हिन्दी / English)']
  };
  var onTr = /\.translate\.goog$/.test(location.hostname) || /[?&]_x_tr_tl=/.test(location.search);
  function trUrl(code) {
    var host = SITE.replace(/-/g, '--').replace(/\./g, '-') + '.translate.goog';
    return 'https://' + host + '/?_x_tr_sl=en&_x_tr_tl=' + encodeURIComponent(code) + '&_x_tr_hl=' + encodeURIComponent(code) + '&_x_tr_pto=wapp';
  }
  var lsh;
  function openLangs() {
    if (!lsh) {
      lsh = el('div', 'fx-ov fx-langov no-print'); lsh.setAttribute('role', 'dialog'); lsh.setAttribute('aria-modal', 'true');
      lsh.appendChild(el('div', 'fx-dlg'));
      lsh.addEventListener('click', function (e) { if (e.target === lsh || e.target.closest('[data-fx=close]')) closeLangs() });
      document.body.appendChild(lsh);
    }
    closeSheet();
    var cur = (location.search.match(/_x_tr_tl=([^&]+)/) || [])[1];
    lsh.querySelector('.fx-dlg').innerHTML = '<div class="fx-dh"><h2>🌐 ' + t(LT.h) + '</h2><button class="fx-x" type="button" data-fx="close" aria-label="Close">✕</button></div>' +
      '<div class="fx-langs">' + INL.map(function (x) {
        return '<a href="' + trUrl(x[0]) + '" rel="noopener"' + (cur === x[0] ? ' class="on"' : '') + ' lang="' + x[0] + '"><b>' + x[1] + '</b><small>' + x[2] + '</small></a>'
      }).join('') + '</div>' +
      (onTr ? '<a class="fx-orig" href="https://' + SITE + '/">' + t(LT.orig) + '</a>' : '') +
      '<p class="fx-note">' + t(LT.note) + '</p>';
    lsh.hidden = false; document.body.classList.add('fx-lock');
  }
  function closeLangs() { if (lsh) lsh.hidden = true; document.body.classList.remove('fx-lock') }
  function langStart() {
    var lg = document.getElementById('lang'); if (!lg) return;
    var b = el('button', 'fx-lbtn no-print', t(LT.btn)); b.type = 'button';
    b.setAttribute('translate', 'no');
    b.addEventListener('click', openLangs);
    lg.insertAdjacentElement('afterend', b);
    lg.addEventListener('click', function () { setTimeout(function () { b.textContent = t(LT.btn) }, 30) });
    // Google Translate par site ko English me rakho (Hinglish ka translation achha nahi hota)
    if (onTr && L() !== 2) { var en = lg.querySelector('button[data-l="2"]'); if (en) en.click() }
  }
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') closeLangs() });

  /* ---------- YouTube channel ---------- */
  var YT = 'https://www.youtube.com/@padhopadaoindia', YT_SUB = YT + '?sub_confirmation=1';
  var YTX = {
    h: ['Hamara YouTube channel', 'हमारा YouTube चैनल', 'Our YouTube channel'],
    p: ['Quality ke video lessons aasan bhasha me. Naye video sabse pehle dekhne ke liye Subscribe karo!',
      'क्वालिटी के वीडियो लेसन आसान भाषा में। नए वीडियो सबसे पहले देखने के लिए Subscribe करें!',
      'Quality video lessons in simple language. Subscribe to see new videos first!'],
    w: ['Channel dekho', 'चैनल देखें', 'Visit channel'],
    s: ['Subscribe karo', 'Subscribe करें', 'Subscribe'],
    f: ['YouTube par judo', 'YouTube पर जुड़ें', 'Join us on YouTube']
  };
  var YT_ICON = '<svg viewBox="0 0 28 20" width="28" height="20" aria-hidden="true"><rect width="28" height="20" rx="5" fill="#ff0000"/><path d="M11 5.5v9l8-4.5z" fill="#fff"/></svg>';
  function ytCard() {
    return '<div class="fx-yt-top">' + YT_ICON.replace(/28" height="20"/, '44" height="32"') + '<div><div class="fx-yt-h">' + t(YTX.h) + '</div><div class="fx-yt-n" translate="no">@padhopadaoindia</div></div></div>' +
      '<p>' + t(YTX.p) + '</p><div class="fx-yt-btns"><a class="fx-yt-sub" href="' + YT_SUB + '" target="_blank" rel="noopener">🔔 ' + t(YTX.s) + '</a>' +
      '<a class="fx-yt-go" href="' + YT + '" target="_blank" rel="noopener">▶ ' + t(YTX.w) + '</a></div>';
  }
  function ytPaint() {
    // Home: progress card ke baad
    var p5 = document.getElementById('p5');
    if (p5) {
      var c = p5.querySelector('.fx-yt');
      if (!c) { c = el('div', 'c2 fx-yt no-print'); var after = p5.querySelector('.fx-home') || p5.querySelector('.hero'); if (after && after.parentNode === p5) after.insertAdjacentElement('afterend', c); else p5.insertBefore(c, p5.firstChild) }
      c.innerHTML = ytCard();
    }
    // Videos section: sabse upar
    var p19 = document.getElementById('p19');
    if (p19) { var v = p19.querySelector('.fx-yt'); if (!v) { v = el('div', 'c2 fx-yt no-print'); p19.insertBefore(v, p19.firstChild) } v.innerHTML = ytCard() }
    // Footer
    var ft = document.getElementById('ft');
    if (ft) { var f = ft.querySelector('.fx-ytf'); if (!f) { f = el('a', 'fx-ytf no-print'); f.href = YT_SUB; f.target = '_blank'; f.rel = 'noopener'; var vc = ft.querySelector('.fx-vc'); vc ? ft.insertBefore(f, vc) : ft.appendChild(f) } f.innerHTML = YT_ICON + '<span>' + t(YTX.f) + '</span>' }
  }
  function ytStart() {
    ['p5', 'p19', 'ft'].forEach(function (id) {
      var n = document.getElementById(id); if (!n) return;
      new MutationObserver(function () { if (!n.querySelector(id === 'ft' ? '.fx-ytf' : '.fx-yt')) ytPaint() }).observe(n, { childList: true });
    });
    var lg = document.getElementById('lang'); if (lg) lg.addEventListener('click', function () { setTimeout(ytPaint, 60) });
    ytPaint();
  }

  /* ---------- Quality Library = Library (lessons) + Terms ---------- */
  var QL = {
    h: ['📚 Quality Library', '📚 क्वालिटी लाइब्रेरी', '📚 Quality Library'],
    s: ['Saare lessons aur quality terms ek hi jagah', 'सारे लेसन और क्वालिटी टर्म्स एक ही जगह', 'All lessons and quality terms in one place'],
    a: ['📘 Lessons', '📘 लेसन', '📘 Lessons'],
    b: ['📖 Terms A–Z', '📖 टर्म्स A–Z', '📖 Terms A–Z']
  };
  function qlGo(n) {
    try { if (S.tab === n) return; S.tab = n; if (typeof save2 === 'function') save2(); render(); window.scrollTo({ top: 0, behavior: RM ? 'auto' : 'smooth' }) } catch (e) { }
  }
  function qlPaint() {
    [['p10', 10], ['p0', 0]].forEach(function (x) {
      var p = document.getElementById(x[0]); if (!p) return;
      var c = p.querySelector('.fx-ql');
      if (!c) c = el('div', 'fx-ql no-print');
      if (p.firstElementChild !== c) p.insertBefore(c, p.firstChild);
      c.innerHTML = '<div class="fx-ql-h">' + t(QL.h) + '</div><div class="fx-ql-s">' + t(QL.s) + '</div>' +
        '<div class="fx-seg" role="tablist"><button type="button" role="tab" data-ql="10" aria-selected="' + (x[1] === 10) + '">' + t(QL.a) + '</button>' +
        '<button type="button" role="tab" data-ql="0" aria-selected="' + (x[1] === 0) + '">' + t(QL.b) + '</button></div>';
    });
  }
  function qlStart() {
    ['p10', 'p0'].forEach(function (id) {
      var n = document.getElementById(id); if (!n) return;
      new MutationObserver(function () { var f = n.firstElementChild; if (!f || !f.classList.contains('fx-ql')) qlPaint() }).observe(n, { childList: true });
    });
    document.addEventListener('click', function (e) { var b = e.target.closest('[data-ql]'); if (b) qlGo(+b.dataset.ql) });
    var lg = document.getElementById('lang'); if (lg) lg.addEventListener('click', function () { setTimeout(qlPaint, 60) });
    qlPaint();
  }

  /* ---------- About: expert team ---------- */
  var TM = {
    h: ['👥 Hamari Expert Team', '👥 हमारी एक्सपर्ट टीम', '👥 Our Expert Team'],
    p: ['Padhopadao India sirf ek insaan ki koshish nahi hai. Hamare saath kai experienced quality professionals jude hain, jinke paas industry me 15–20 saal ka practical experience hai. Hum sab milkar aapko training denge, har cheez aasan bhasha me aur factory ke asli examples ke saath.',
      'पढ़ोपढ़ाओ इंडिया सिर्फ एक इंसान की कोशिश नहीं है। हमारे साथ कई अनुभवी क्वालिटी प्रोफेशनल्स जुड़े हैं, जिनके पास इंडस्ट्री में 15–20 साल का प्रैक्टिकल अनुभव है। हम सब मिलकर आपको ट्रेनिंग देंगे, हर चीज़ आसान भाषा में और फैक्ट्री के असली उदाहरणों के साथ।',
      'Padhopadao India is not a one-person effort. We are a group of experienced quality professionals with 15–20 years of hands-on industry experience. Together, we will train you on everything, in simple language and with real factory examples.'],
    f: [
      ['🏭', ['15–20 saal ka industry experience', '15–20 साल का इंडस्ट्री अनुभव', '15–20 years of industry experience']],
      ['🗣️', ['Aasan bhasha: Hinglish, Hindi, English', 'आसान भाषा: Hinglish, हिन्दी, English', 'Simple language: Hinglish, Hindi, English']],
      ['🔧', ['Shop-floor ke asli examples', 'शॉप-फ्लोर के असली उदाहरण', 'Real shop-floor examples']],
      ['🎓', ['Student se professional tak, sabke liye', 'स्टूडेंट से प्रोफेशनल तक, सबके लिए', 'For everyone, from students to professionals']]
    ],
    c: ['Aapka sawaal, hamara experience. Saath milkar seekhenge aur aage badhenge. 🙏', 'आपका सवाल, हमारा अनुभव। साथ मिलकर सीखेंगे और आगे बढ़ेंगे। 🙏', 'Your questions, our experience. Let’s learn and grow together. 🙏'],
    b: ['✉️ Hamse baat karo', '✉️ हमसे बात करें', '✉️ Talk to us']
  };
  function teamPaint() {
    var p6 = document.getElementById('p6'); if (!p6) return;
    var c = p6.querySelector('.fx-team');
    if (!c) {
      c = el('div', 'c2 fx-team');
      var kids = [].slice.call(p6.children), after = null;
      kids.forEach(function (k) { if (/ISO 9001|Certif/.test(k.textContent)) after = k });
      if (after) after.insertAdjacentElement('afterend', c); else p6.appendChild(c);
    }
    c.innerHTML = '<h2>' + t(TM.h) + '</h2><p>' + t(TM.p) + '</p><div class="fx-team-g">' +
      TM.f.map(function (x) { return '<div><span>' + x[0] + '</span><b>' + t(x[1]) + '</b></div>' }).join('') +
      '</div><p class="fx-team-c">' + t(TM.c) + '</p><button class="btn" type="button" data-fx-go="8">' + t(TM.b) + '</button>';
  }
  function teamStart() {
    var p6 = document.getElementById('p6'); if (!p6) return;
    new MutationObserver(function () { if (!p6.querySelector('.fx-team')) teamPaint() }).observe(p6, { childList: true });
    var lg = document.getElementById('lang'); if (lg) lg.addEventListener('click', function () { setTimeout(teamPaint, 60) });
    document.addEventListener('click', function (e) { var b = e.target.closest('[data-fx-go]'); if (b) goTab(+b.getAttribute('data-fx-go')) });
    teamPaint();
  }

  /* ---------- Daily Challenge (5 quiz, roz naye) ---------- */
  var DC = { s: null, i: 0, sc: 0, picked: -1 };
  var DCX = {
    h: ['🎯 Aaj ka Challenge', '🎯 आज की चुनौती', '🎯 Daily Challenge'],
    d: ['5 sawaal, roz naye. Sahi jawab par XP aur sab sahi par bonus!', '5 सवाल, रोज़ नए। सही जवाब पर XP और सब सही पर बोनस!', '5 new questions every day. XP for each right answer, bonus for a perfect score!'],
    go: ['▶ Shuru karo', '▶ शुरू करो', '▶ Start'], nx: ['Aage →', 'आगे →', 'Next →'], fin: ['Result dekho', 'रिज़ल्ट देखो', 'See result'],
    done: ['✅ Aaj ka challenge ho gaya', '✅ आज की चुनौती पूरी', '✅ Today\'s challenge done'], back: ['Kal phir aana!', 'कल फिर आना!', 'Come back tomorrow!'],
    again: ['Dobara practice (XP nahi)', 'दोबारा अभ्यास (XP नहीं)', 'Practise again (no XP)'], q: ['Sawaal', 'सवाल', 'Question']
  };
  function dcRng(seed) { var x = seed >>> 0 || 1; return function () { x = (Math.imul(x, 1664525) + 1013904223) >>> 0; return x / 4294967296 } }
  function dcSet(practice) {
    var d = today(), seed = 0, i; for (i = 0; i < d.length; i++) seed = (seed * 31 + d.charCodeAt(i)) >>> 0;
    if (practice) seed = (seed + Date.now()) >>> 0;
    var r = dcRng(seed), pool = (window.NLDB && NLDB.lessons || []).filter(function (l) { return l.quiz && l.quiz.split('|').length >= 3 }), out = [], used = {};
    while (out.length < 5 && pool.length > out.length) {
      var l = pool[Math.floor(r() * pool.length)]; if (used[l.term + l.quiz]) continue; used[l.term + l.quiz] = 1;
      var p = l.quiz.split('|'), opts = p.slice(1).map(function (o, k) { return { o: o, ok: k === 0 } });
      for (i = opts.length - 1; i > 0; i--) { var k = Math.floor(r() * (i + 1)), tmp = opts[i]; opts[i] = opts[k]; opts[k] = tmp }
      out.push({ q: p[0], opts: opts, term: l.term });
    }
    return out;
  }
  function dcHtml() {
    var done = D.dc && D.dc.d === today(), S0 = DC.s, h;
    if (!S0) {
      h = '<div class="fx-dc-h">' + t(DCX.h) + '</div>';
      if (done) h += '<p>' + t(DCX.done) + ': <b>' + D.dc.s + '/5</b>. ' + t(DCX.back) + '</p><button class="fx-dc-b alt" data-dc="start" type="button">' + t(DCX.again) + '</button>';
      else h += '<p>' + t(DCX.d) + '</p><button class="fx-dc-b" data-dc="start" type="button">' + t(DCX.go) + '</button>';
      return h;
    }
    if (DC.i >= S0.length) {
      var perfect = DC.sc === S0.length;
      return '<div class="fx-dc-h">' + (perfect ? '🏆' : '🎉') + ' ' + DC.sc + '/' + S0.length + '</div><p>' + (DC.practice ? '' : '+' + (DC.sc * 5 + (perfect ? 10 : 0)) + ' XP') + '</p><button class="fx-dc-b" data-dc="close" type="button">OK</button>';
    }
    var q = S0[DC.i];
    h = '<div class="fx-dc-h">' + t(DCX.q) + ' ' + (DC.i + 1) + '/' + S0.length + ' <small>· ' + esc2(q.term) + '</small></div><p class="fx-dc-q">' + esc2(q.q) + '</p>';
    q.opts.forEach(function (o, k) {
      var c = 'fx-dc-o'; if (DC.picked > -1) { if (o.ok) c += ' ok'; else if (k === DC.picked) c += ' bad' }
      h += '<button type="button" class="' + c + '" data-dc="pick" data-k="' + k + '"' + (DC.picked > -1 ? ' disabled' : '') + '>' + esc2(o.o) + '</button>';
    });
    if (DC.picked > -1) h += '<button class="fx-dc-b" data-dc="next" type="button">' + t(DC.i + 1 >= S0.length ? DCX.fin : DCX.nx) + '</button>';
    return h;
  }
  function esc2(s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c] }) }
  function dcPaint() {
    var p5 = document.getElementById('p5'); if (!p5) return;
    var c = p5.querySelector('.fx-dc');
    if (!c) { c = el('div', 'c2 fx-dc no-print'); var a = p5.querySelector('.fx-yt') || p5.querySelector('.fx-home') || p5.querySelector('.hero'); if (a && a.parentNode === p5) a.insertAdjacentElement('afterend', c); else p5.insertBefore(c, p5.firstChild) }
    c.innerHTML = dcHtml();
  }
  document.addEventListener('click', function (e) {
    var b = e.target.closest('[data-dc]'); if (!b) return; var a = b.getAttribute('data-dc'), r = b.getBoundingClientRect();
    if (a === 'start') { var done = D.dc && D.dc.d === today(); DC = { s: dcSet(done), i: 0, sc: 0, picked: -1, practice: done } }
    else if (a === 'pick' && DC.picked < 0) {
      var k = +b.getAttribute('data-k'); DC.picked = k;
      if (DC.s[DC.i].opts[k].ok) { DC.sc++; if (!DC.practice) addXP(5, r.left + r.width / 2, r.top); try { confetti(r.left + r.width / 2, r.top, 18) } catch (x) { } }
    }
    else if (a === 'next') { DC.i++; DC.picked = -1; if (DC.i >= DC.s.length && !DC.practice) { var bonus = DC.sc === DC.s.length ? 10 : 0; D.dc = { d: today(), s: DC.sc }; save(); if (bonus) { addXP(bonus, r.left + r.width / 2, r.top); try { confetti(r.left + r.width / 2, r.top, 60) } catch (x) { } } } }
    else if (a === 'close') DC = { s: null, i: 0, sc: 0, picked: -1 };
    dcPaint();
  });
  function dcStart() {
    var p5 = document.getElementById('p5'); if (!p5) return;
    new MutationObserver(function () { if (!p5.querySelector('.fx-dc')) dcPaint() }).observe(p5, { childList: true });
    var lg = document.getElementById('lang'); if (lg) lg.addEventListener('click', function () { setTimeout(dcPaint, 70) });
    dcPaint();
  }

  /* ---------- SEO guides links + ?q= deep link ---------- */
  function guidesPaint() {
    var ft = document.getElementById('ft'); if (!ft || ft.querySelector('.fx-guides')) return;
    var d = document.createElement('p'); d.className = 'fx-guides';
    d.innerHTML = '📘 ' + t(['Quality Guides','क्वालिटी गाइड्स','Quality Guides']) + ': <a href="/learn/gdt.html">GD&amp;T</a> · <a href="/learn/spc.html">SPC</a> · <a href="/learn/grr.html">Gauge R&amp;R</a> · <a href="/learn/fmea.html">FMEA</a> · <a href="/learn/ppap.html">PPAP</a> · <a href="/learn/apqp.html">APQP</a> · <a href="/learn/cpk.html">Cp/Cpk</a> · <a href="/learn/7-qc-tools.html">7 QC Tools</a> · <a href="/learn/8d.html">8D</a> · <a href="/learn/control-plan.html">Control Plan</a> · <a href="/learn/aql.html">AQL</a> · <a href="/learn/">' + t(['Sab guides','सभी गाइड्स','All guides']) + '</a> · <a href="/tools/7-qc-tools.html">🧰 7 QC Tools Generator</a> · <a href="/tools/rootcause-iq.html">🔍 RootCause IQ X</a>';
    ft.appendChild(d);
  }
  function guidesStart() {
    var ft = document.getElementById('ft'); if (!ft) return;
    new MutationObserver(guidesPaint).observe(ft, { childList: true });
    guidesPaint();
  }
  function deepLink() {
    var q = new URLSearchParams(location.search).get('q');
    if (!q || typeof S === 'undefined' || typeof render !== 'function') return;
    S.tab = 10; if (window.__qlAll) window.__qlAll(q); render();
    try { window.scrollTo(0, 0) } catch (e) { }
  }

  /* ---------- language refresh for once-mounted bits ---------- */
  document.addEventListener('click', function (e) {
    if (!e.target.closest('#lang')) return;
    setTimeout(function () {
      var ii = document.getElementById('inIntro'); if (ii && typeof IN_INTRO !== 'undefined') ii.textContent = IN_INTRO[S.l];
      var g = document.querySelector('#ft .fx-guides'); if (g) { g.remove(); guidesPaint() }
    }, 80);
  });

  /* ---------- home thought share ---------- */
  document.addEventListener('click', function (e) {
    var b = e.target.closest('#hts'); if (!b) return;
    var q = b.parentNode.querySelector('.quote'); if (!q) return;
    var txt = q.textContent.trim() + ' — Quality Gyan by Padhopadao India https://www.padhopadaoindia.com/';
    if (navigator.share) { navigator.share({ text: txt }).catch(function () { }) }
    else { try { navigator.clipboard.writeText(txt); b.textContent = '✓ Copied' } catch (x) { } }
  });

  /* ---------- start ---------- */
  function start() {
    try { deepLink() } catch (e) { }
    try { guidesStart() } catch (e) { }
    try { dcStart() } catch (e) { }
    makeChip(); makeNav();
    var tabs = document.getElementById('tabs');
    if (tabs) new MutationObserver(onTabs).observe(tabs, { childList: true, subtree: true, attributes: true, attributeFilter: ['aria-pressed'] });
    var p5 = document.getElementById('p5');
    if (p5) new MutationObserver(function () { if (!p5.querySelector('.fx-home')) ensureHome() }).observe(p5, { childList: true });
    onTabs(); visit(); checkBadges(); paint();
    try { vcStart() } catch (e) { }
    try { langStart() } catch (e) { }
    try { ytStart() } catch (e) { }
    try { teamStart() } catch (e) { }
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start); else start();
})();
