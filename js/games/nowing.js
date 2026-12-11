/* Warm Up: NOW OR ALWAYS? (grammar game G11, Beginner to Pre-Intermediate).
   Trains: present continuous (happening now: -ing) vs present simple (always, every day: no -ing),
   and the -ing trap: "I go swimming every Sunday." / "I like dancing." have -ing but are NOT now.
   A sentence appears: with a gap and a verb ("Look! The baby ___ now. (sleep)") or whole (an -ing trap).
   Everyone thinks, then 3, 2, 1... SHOW! Hands: point down = NOW (-ing), draw a circle = ALWAYS (no -ing).
   Space reveals: the right card lights up, the gap fills, the signal words light up, the rule (WHY?),
   a picked student says the sentence, then "Flip it!": say it again with "every day" / "right now".
   T chooses: mixed, fill the verb only, -ing traps only.
   Keys: Space countdown / reveal / next, T mode, N other sentence, P other student, 1-4 team points.
   Content: content/nowing.js through the edit layer (Edit mode, E). */
(function () {
  'use strict';
  var WU = window.WU, kit = WU.kit, gram = WU.gram;

  var scr = kit.screen({
    game: 'nowing', title: 'Now or Always?', content: function () { return WU.content.nowingScreen; },
    fields: [
      { type: 'head', label: 'Sentence' },
      { k: 'tag', label: 'Tag at the top (empty = hide)', type: 'text', max: 24 },
      { k: 'rule', label: 'Rule line', type: 'text', max: 90 }, { k: 'ruleShow', label: 'Rule line', type: 'bool' },
      { k: 'count', label: 'Countdown before SHOW (seconds, 0 = none)', type: 'num', min: 0, max: 10 },
      { k: 'show', label: 'Show signal', type: 'text', max: 16 },
      { type: 'head', label: 'The two cards' },
      { k: 'cNow', label: 'Card 1 (now)', type: 'text', max: 14 }, { k: 'sNow', label: 'Card 1 form', type: 'text', max: 14 },
      { k: 'hNow', label: 'Card 1: how to show it', type: 'text', max: 40 },
      { k: 'cAlw', label: 'Card 2 (always)', type: 'text', max: 14 }, { k: 'sAlw', label: 'Card 2 form', type: 'text', max: 14 },
      { k: 'hAlw', label: 'Card 2: how to show it', type: 'text', max: 40 },
      { type: 'head', label: 'T key' },
      { k: 'mAll', label: 'Mixed', type: 'text', max: 20 }, { k: 'mGap', label: 'Fill the verb only', type: 'text', max: 20 }, { k: 'mTrap', label: '-ing traps only', type: 'text', max: 20 },
      { type: 'head', label: 'After the reveal' },
      { k: 'whyLabel', label: 'Label in front of the rule', type: 'text', max: 12 }, { k: 'whyShow', label: 'The rule (WHY?)', type: 'bool' },
      { k: 'say', label: 'Picked student ({name})', type: 'text', max: 50 },
      { k: 'flip', label: 'Flip line (then the time words)', type: 'text', max: 40 }, { k: 'flipShow', label: 'Flip it! line', type: 'bool' },
      { k: 'flipNow', label: 'Time words for a NOW flip', type: 'text', max: 20 }, { k: 'flipAlw', label: 'Time words for an ALWAYS flip', type: 'text', max: 20 },
      { k: 'demo', label: 'Teacher demo banner (first sentence only)', type: 'text', max: 40 },
      { k: 'demoShow', label: 'Teacher demo round', type: 'bool', on: 'On', off: 'Off' }
    ]
  });
  WU.registerList('nowing', 'items', {
    gameTitle: 'Now or Always?', label: 'Sentences',
    defaults: function (l) { return WU.content.nowing[l].items; },
    norm: function (r) { return { text: r.text || '', verb: r.verb || '', answer: r.answer === 'now' ? 'now' : 'always', form: r.form || '', clue: r.clue || '', pic: r.pic || '', why: r.why || '' }; },
    fields: function () {
      return [
        { k: 'text', label: 'Sentence (___ = the verb gap; no gap = an -ing trap)', type: 'text', max: 110 },
        { k: 'verb', label: 'Verb in brackets (gap sentences)', type: 'text', max: 20 },
        { k: 'answer', label: 'Answer', type: 'select', options: [['now', 'now (-ing)'], ['always', 'always (no -ing)']] },
        { k: 'form', label: 'Verb form in the gap (is sleeping, sleeps)', type: 'text', max: 30 },
        { k: 'clue', label: 'Signal words to light up (comma list)', type: 'text', max: 60 },
        { k: 'pic', label: 'Picture', type: 'pic' },
        { k: 'why', label: 'The rule (shown after the reveal)', type: 'text', max: 110 }
      ];
    },
    blank: function () { return { text: 'Look! The dog ___.', verb: 'run', answer: 'now', form: 'is running', clue: 'Look!', pic: 'dog', why: 'Look! = happening now: is + -ing' }; }
  });

  var sh, box, st, offContent = null, timers = [];
  var deck = kit.deck();
  var MODES = ['all', 'gap', 'trap'];

  function isGap(x) { return String(x.text).indexOf('___') >= 0; }
  function pool() { var m = st.mode; return WU.list('nowing', 'items', WU.state.level).filter(function (x) { return x.text && (m === 'all' || (m === 'gap') === isGap(x)); }); }
  function item() { return WU.list('nowing', 'items', WU.state.level).filter(function (x) { return x.id === st.id; })[0] || null; }
  function clearT() { timers.forEach(clearTimeout); timers = []; }
  function newItem() { var p = pool(); if (!p.length) { st.mode = 'all'; p = pool(); } var it = deck(p); st.id = it ? it.id : null; }
  function ek(it, f) { return ' data-edit="nowing:items:' + it.id + ':' + f + '"'; }
  function modeKey() { return { all: 'mAll', gap: 'mGap', trap: 'mTrap' }[st.mode]; }
  function modeName() { return scr.get()[modeKey()]; }

  // Light up the signal words (whole words / phrases, any case) inside a piece of plain text; returns escaped HTML.
  function lightUp(txt, clue, on) {
    var cs = on ? String(clue || '').split(',').map(function (c) { return c.trim(); }).filter(Boolean) : [];
    if (!cs.length) return WU.esc(txt);
    var re = new RegExp('(' + cs.map(function (c) { return c.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'); }).sort(function (a, b) { return b.length - a.length; })
      .map(function (c) { return (/^\w/.test(c) ? '\\b' : '') + c + (/\w$/.test(c) ? '\\b' : ''); }).join('|') + ')', 'gi');
    var out = '', last = 0, m;
    while ((m = re.exec(txt))) { out += WU.esc(txt.slice(last, m.index)) + '<mark class="nwclue">' + WU.esc(m[0]) + '</mark>'; last = m.index + m[0].length; if (!m[0]) re.lastIndex++; }
    return out + WU.esc(txt.slice(last));
  }
  // The sentence: the gap shows the verb in brackets; on reveal it fills with the form and the signal words light up.
  function sentence(it, rev) {
    var parts = String(it.text).split('___'), h = lightUp(parts[0], it.clue, rev);
    for (var i = 1; i < parts.length; i++) {
      if (rev) {
        var f = it.form || '';
        if (/(^|[.!?]\s+)$/.test(parts.slice(0, i).join('___'))) f = f.charAt(0).toUpperCase() + f.slice(1);
        h += '<span class="gfill"' + ek(it, 'form') + '>' + WU.esc(f) + '</span>';
      } else h += '<span class="gap"></span>' + (it.verb ? '<span class="nwverb"' + ek(it, 'verb') + '>(' + WU.esc(it.verb) + ')</span>' : '');
      h += lightUp(parts[i], it.clue, rev);
    }
    return h;
  }
  // Card pictures: NOW = a hand pointing down at a spot (here, now); ALWAYS = a circle arrow (again and again).
  function icon(k) {
    if (k === 'now') return '<svg viewBox="0 0 100 100" class="nwico"><ellipse cx="50" cy="86" rx="30" ry="9" fill="#ff4fc3" stroke="#0d0d0d" stroke-width="4"></ellipse>' +
      '<rect x="40" y="8" width="20" height="58" rx="10" fill="#f5c9a0" stroke="#0d0d0d" stroke-width="4"></rect><path d="M30 52 L50 74 L70 52" fill="none" stroke="#0d0d0d" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"></path></svg>';
    return '<svg viewBox="0 0 100 100" class="nwico"><path d="M78 50 A28 28 0 1 1 64 25.8" fill="none" stroke="#0d0d0d" stroke-width="9" stroke-linecap="round"></path>' +
      '<path d="M56 10 L74 24 L54 36 Z" fill="#0d0d0d"></path><circle cx="50" cy="50" r="8" fill="#3d6bff" stroke="#0d0d0d" stroke-width="4"></circle></svg>';
  }

  function render() {
    var S = scr.get(), it = item(), ph = st.phase, rev = ph === 'reveal', h = '';
    h += '<div class="ghead">' + kit.chip(S.tag, scr.ea('tag'), '#ff4fc3') +
      '<div class="gpill nwmode" data-h="mode"' + scr.ea(modeKey()) + '>' + WU.esc(modeName()) + '</div>' +
      (st.demo && S.demo ? '<div class="demo"' + scr.ea('demo') + '>' + WU.esc(S.demo) + '</div>' : '') + '</div>';
    h += '<div class="arcard' + (rev ? ' lit' : '') + '">' + (it && it.pic ? '<div class="arpic"' + ek(it, 'pic') + '>' + WU.pic(it.pic) + '</div>' : '') +
      '<div class="artext"' + (it ? ek(it, 'text') : '') + '>' + (it ? sentence(it, rev) : '') + '</div></div>';
    h += '<div class="arbottom">';
    if (ph === 'count') h += '<div class="gnum" data-auto>' + st.left + '</div>';
    else {
      if (ph === 'show') h += '<div class="gshow arshow"' + scr.ea('show') + '>' + WU.esc(S.show) + '</div>';
      h += '<div class="arcards">' + [['now', 'cNow', 'sNow', 'hNow'], ['always', 'cAlw', 'sAlw', 'hAlw']].map(function (c) {
        return '<div class="arc nwc nw-' + c[0] + (rev && it ? (it.answer === c[0] ? ' ok' : ' dim') : '') + '">' + icon(c[0]) +
          '<div class="arw"><span' + scr.ea(c[1]) + '>' + WU.esc(S[c[1]]) + '</span> <small' + scr.ea(c[2]) + '>' + WU.esc(S[c[2]]) + '</small></div>' +
          '<div class="arh"' + scr.ea(c[3]) + '>' + WU.esc(S[c[3]]) + '</div></div>';
      }).join('') + '</div>';
      if (rev) {
        h += '<div class="arafter">';
        if (S.whyShow && it && it.why) h += '<div class="arwhy">' + (S.whyLabel ? '<b' + scr.ea('whyLabel') + '>' + WU.esc(S.whyLabel) + '</b>' : '') + '<span' + ek(it, 'why') + '>' + WU.esc(it.why) + '</span></div>';
        h += '<div class="nwrow">' + gram.who(S.say, scr.ea('say'), st.who);
        if (S.flipShow && S.flip && it) { var fk = it.answer === 'now' ? 'flipAlw' : 'flipNow'; h += '<div class="nwflip"><span' + scr.ea('flip') + '>' + WU.esc(S.flip) + '</span> <b' + scr.ea(fk) + '>' + WU.esc(S[fk]) + '</b></div>'; }
        h += '</div></div>';
      } else if (ph === 'ask' && S.ruleShow && S.rule) h += '<div class="rule"' + scr.ea('rule') + '>' + WU.esc(S.rule) + '</div>';
    }
    h += '</div>';
    box.querySelector('.layer').innerHTML = h;
    kit.fit(box.querySelector('.artext'), it && it.pic ? 100 : 108, 48);
    var mb = box.querySelector('[data-h="mode"]'); if (mb) mb.onclick = function (e) { if (!WU.editing) { e.stopPropagation(); keyAction('T'); } };
    renderHints();
  }
  function renderHints() {
    var sc = WU.state.teams ? [['S', 'scores']] : [], ph = st.phase, go;
    var hs = ph === 'ask' ? [['SPACE', '3, 2, 1... show!'], ['T', 'mixed / verbs / traps'], ['N', 'other sentence'], ['Esc', 'home']]
      : ph === 'count' ? [['SPACE', 'show now'], ['Esc', 'home']]
      : ph === 'show' ? [['SPACE', 'reveal'], ['Esc', 'home']]
      : [['SPACE', 'next sentence'], ['T', 'mixed / verbs / traps'], ['P', 'other student'], ['Esc', 'home']];
    kit.hints(sh.root, hs.concat(sc), keyAction);
    go = hs[0][1];
    kit.go(box, go, function () { keyAction('SPACE'); });
    kit.tap(box.querySelectorAll('.arcard'), function () { keyAction('SPACE'); });
  }

  /* ---------- flow ---------- */
  function countdown() {
    var n = Math.max(0, Math.min(10, +scr.get().count || 0));
    clearT();
    if (!n) { showNow(); return; }
    st.phase = 'count'; st.left = n; render(); WU.sound.beep(660);
    var tick = function () {
      if (!st || st.phase !== 'count') return;
      st.left--;
      if (st.left <= 0) { showNow(); return; }
      WU.sound.beep(660); render(); timers.push(setTimeout(tick, 1000));
    };
    timers.push(setTimeout(tick, 1000));
  }
  function showNow() { clearT(); st.phase = 'show'; WU.sound.slam(); render(); }
  function reveal() { clearT(); st.phase = 'reveal'; st.who = kit.student(); WU.sound.ding(); render(); }
  function next() { clearT(); st.demo = false; newItem(); st.phase = 'ask'; WU.sound.pop(); render(); }
  function refresh() { if (!st) return; if (!st.moved) st.demo = !!scr.get().demoShow; if (!item()) newItem(); if (st.phase !== 'count') render(); }
  function keyAction(k) {
    if (!st) return;
    var ph = st.phase;
    if (k === 'SPACE') { st.moved = true; if (ph === 'ask') countdown(); else if (ph === 'count') showNow(); else if (ph === 'show') reveal(); else next(); }
    else if (k === 'T') {
      if (ph === 'count' || ph === 'show') return;
      st.moved = true; st.mode = MODES[(MODES.indexOf(st.mode) + 1) % MODES.length];
      if (!pool().length) st.mode = MODES[(MODES.indexOf(st.mode) + 1) % MODES.length];
      WU.store.set('nowing-mode', st.mode); WU.toast(modeName()); next();
    }
    else if (k === 'N') { if (ph === 'ask') { st.moved = true; st.demo = false; newItem(); WU.sound.clack(); render(); } }
    else if (k === 'P') { if (ph === 'reveal') { st.who = kit.student([st.who]); WU.sound.clack(); render(); } }
    else if (k === 'S') sh.toggleScores();
    else if (k === 'Esc') WU.go('home');
  }

  WU.views.nowing = {
    title: 'Now or Always?',
    teacher: function () {
      if (!st) return null;
      var it = item(), S = scr.get(), sec = [], info = [];
      if (it) {
        sec.push({ label: 'Answer', text: (it.answer === 'now' ? S.cNow + ' (' + S.sNow + ')' : S.cAlw + ' (' + S.sAlw + ')') + (it.form ? ': ' + it.form : ''), big: true });
        if (it.why) sec.push({ label: 'Why', text: it.why });
        info.push({ label: 'Sentence', text: it.text + (it.verb ? ' (' + it.verb + ')' : '') });
      }
      info.push({ label: 'T key', text: modeName() });
      if (st.who && st.phase === 'reveal') info.push({ label: 'Says the sentence', text: st.who });
      return { secret: sec, info: info };
    },
    help: function () { return [['Space', 'countdown / reveal / next sentence'], ['T', 'mixed / fill the verb / -ing traps'], ['N', 'other sentence'], ['P', 'other student (after the reveal)'], ['1 - 4', 'team point'], ['S', 'show / hide scores']]; },
    mount: function (el) {
      sh = gram.shell(el, 'arg nwg', 'Now or Always?', 'nowing-sb'); box = sh.box;
      st = { phase: 'ask', id: null, mode: WU.store.get('nowing-mode', 'all'), demo: !!scr.get().demoShow, who: null };
      if (MODES.indexOf(st.mode) < 0) st.mode = 'all';
      newItem(); render();
      if (document.fonts && document.fonts.ready) document.fonts.ready.then(function () { if (st) render(); });
      offContent = WU.on('content', refresh);
    },
    unmount: function () { clearT(); if (offContent) offContent(); if (sh) sh.destroy(); sh = box = st = null; },
    onKey: function (e) {
      if (sh.sb && sh.sb.onKey(e)) return true;
      if (e.code === 'Space') { e.preventDefault(); keyAction('SPACE'); return true; }
      var map = { t: 'T', n: 'N', p: 'P', s: 'S' }, k = map[e.key.toLowerCase()];
      if (k) { keyAction(k); return true; }
    }
  };
})();
