/* Warm Up: SORT IT! (vocabulary + grammar). Two groups, one on each side of the board. A word from the taught units
   appears in the middle; while a short bar runs the class decides, then 3, 2, 1... everyone points LEFT or RIGHT.
   Space (or the end of the bar) sends the word to its group; Space again = next word. After the round: all sorted.
   Keys: Space send the word / next word, N other set, S scores.
   Content: content/sortit.js through the edit layer (Edit mode, E). */
(function () {
  'use strict';
  var WU = window.WU, kit = WU.kit, gram = WU.gram;

  var scr = kit.screen({
    game: 'sortit', title: 'Sort It!', content: function () { return WU.content.sortitScreen; },
    fields: [
      { type: 'head', label: 'Card' },
      { k: 'tag', label: 'Tag at the top (empty = hide)', type: 'text', max: 30 },
      { k: 'unitShow', label: 'Unit tag', type: 'bool' },
      { k: 'task', label: 'Task under the word', type: 'text', max: 60 },
      { k: 'perRound', label: 'Words per round', type: 'num', min: 2, max: 20 },
      { k: 'thinkSec', label: 'Thinking time per word (seconds, 0 = no bar)', type: 'num', min: 0, max: 60 },
      { k: 'done', label: 'Line when the round is over', type: 'text', max: 60 }
    ].concat(kit.demoFields)
  });
  WU.registerList('sortit', 'sets', {
    gameTitle: 'Sort It!', label: 'Sets (two groups)',
    defaults: function (l) { return WU.content.sortit[l].sets; },
    norm: function (r) { return { unit: r.unit || '', left: r.left || '', right: r.right || '', lw: r.lw || '', rw: r.rw || '' }; },
    fields: function () {
      return [{ k: 'unit', label: 'Unit (tag)', type: 'text', max: 50 },
        { k: 'left', label: 'Left group name', type: 'text', max: 40 }, { k: 'lw', label: 'Left group words (comma between)', type: 'text', max: 400 },
        { k: 'right', label: 'Right group name', type: 'text', max: 40 }, { k: 'rw', label: 'Right group words (comma between)', type: 'text', max: 400 }];
    },
    blank: function () { return { unit: '', left: 'FRUIT', right: 'VEGETABLES', lw: 'apple, banana, orange', rw: 'carrot, potato, onion' }; }
  });

  function split(s) { return String(s || '').split(',').map(function (x) { return x.trim(); }).filter(Boolean); }
  // All the words of a set: [{ w, side: 'L' | 'R', k: 'lw' | 'rw' }].
  function wordsOf(s) {
    if (!s) return [];
    return split(s.lw).map(function (w) { return { w: w, side: 'L', k: 'lw' }; }).concat(split(s.rw).map(function (w) { return { w: w, side: 'R', k: 'rw' }; }));
  }
  function ok(s) { return !!(s && s.left && s.right && split(s.lw).length && split(s.rw).length); }
  // A round: up to n words, both groups in it, mixed.
  function round(s, n) {
    var L = WU.shuffle(wordsOf(s).filter(function (x) { return x.side === 'L'; })), R = WU.shuffle(wordsOf(s).filter(function (x) { return x.side === 'R'; }));
    n = Math.max(2, Math.min(n || 8, L.length + R.length));
    var out = [], i = 0;
    while (out.length < n && (L.length || R.length)) { var src = (i++ % 2 === 0 ? L : R); if (!src.length) src = L.length ? L : R; out.push(src.shift()); }
    return WU.shuffle(out);
  }
  WU.engines = WU.engines || {};
  WU.engines.sortit = { ok: ok, round: round, split: split };

  var sh, box, st, offContent = null, deck = kit.deck(), bar = gram.bar();
  function S() { return scr.get(); }
  function pool() { return WU.list('sortit', 'sets', WU.state.level).filter(ok); }
  function set() { return WU.list('sortit', 'sets', WU.state.level).filter(function (s) { return s.id === st.id; })[0] || null; }
  function sig(s) { return s ? [s.left, s.right, s.lw, s.rw].join('|') : ''; }
  function newSet() { var s = deck(pool()); st.id = s ? s.id : null; st.sig = sig(s); st.words = s ? round(s, +S().perRound || 8) : []; st.i = 0; st.placed = false; }

  function chip(x, c) { return '<span class="sochip"' + WU.editAttr('sortit', 'sets', c.id, x.k) + '>' + WU.esc(x.w) + '</span>'; }
  function render() {
    var s = S(), c = set(), h = '';
    h += '<div class="ghead">' + kit.chip(s.tag, scr.ea('tag'), '#ff4fc3') +
      (c && s.unitShow && c.unit && !(st.demo && s.demo) ? '<div class="gpill alt sounit"' + WU.editAttr('sortit', 'sets', c.id, 'unit') + '>' + WU.esc(c.unit) + '</div>' : '') +
      (st.demo && s.demo ? '<div class="demo"' + scr.ea('demo') + '>' + WU.esc(s.demo) + '</div>' : '') + '</div>';
    var n = st.words.length, done = st.i >= n;
    if (!done && !st.placed) h += bar.html();
    if (!ok(c) || !n) { h += '<div class="soempty" data-ctrl>No sets for this level yet. Press E to add some.</div>'; box.querySelector('.layer').innerHTML = h; renderHints(); return; }
    var shown = st.words.slice(0, st.i + (st.placed ? 1 : 0));
    ['L', 'R'].forEach(function (side) {
      var key = side === 'L' ? 'left' : 'right';
      h += '<div class="sobin so' + side + '"><div class="sohead"' + WU.editAttr('sortit', 'sets', c.id, key) + '>' + WU.esc(c[key]) + '</div><div class="sochips">' +
        shown.filter(function (x) { return x.side === side; }).map(function (x) { return chip(x, c); }).join('') + '</div><div class="soarrow" data-ctrl>' + (side === 'L' ? '◀' : '▶') + '</div></div>';
    });
    h += '<div class="somid">';
    if (!done) {
      var cur = st.words[st.i];
      h += '<div class="socount" data-auto>' + (st.i + 1) + ' / ' + n + '</div>';
      h += '<div class="socard' + (st.placed ? ' gone ' + cur.side : '') + '"' + WU.editAttr('sortit', 'sets', c.id, cur.k) + '>' + WU.esc(cur.w) + '</div>';
      h += '<div class="sotask"' + scr.ea('task') + '>' + WU.esc(s.task) + '</div>';
    } else h += '<div class="sodone"' + scr.ea('done') + '>' + WU.esc(s.done) + '</div>';
    h += '</div>';
    box.querySelector('.layer').innerHTML = h;
    kit.fit(box.querySelector('.socard'), 84, 30);
    if (!done && !st.placed) bar.redraw(box);
    kit.tap(box.querySelectorAll('.socard, .sodone, .sobin'), function () { keyAction('SPACE'); });
    renderHints();
  }
  function renderHints() {
    var sc = WU.state.teams ? [['S', 'scores']] : [], done = st.i >= st.words.length, hs;
    if (done) hs = [['SPACE', 'next set'], ['N', 'other set'], ['Esc', 'home']];
    else hs = [['SPACE', st.placed ? 'next word' : 'send it'], ['N', 'other set'], ['Esc', 'home']];
    kit.hints(sh.root, hs.concat(sc), keyAction);
    kit.go(box, hs[0][1], function () { keyAction('SPACE'); });
  }

  /* ---------- flow ---------- */
  function startWord() {
    st.placed = false; render();
    var sec = Math.max(0, Math.min(60, +S().thinkSec || 0));
    if (sec && st.i < st.words.length) bar.start(box, sec, function () { if (st && !st.placed) place(); });
  }
  function place() { bar.stop(); st.placed = true; WU.sound.pop(); render(); }
  function step() {
    if (st.i >= st.words.length) { next(); return; }
    if (!st.placed) { place(); return; }
    st.i++;
    if (st.i >= st.words.length) { bar.stop(); WU.sound.ding(); render(); return; }
    startWord();
  }
  function next() { bar.stop(); st.demo = false; newSet(); WU.sound.pop(); startWord(); }
  function keyAction(k) {
    if (k === 'SPACE') { st.moved = true; step(); }
    else if (k === 'N') { st.moved = true; next(); }
    else if (k === 'S') sh.toggleScores();
    else if (k === 'Esc') WU.go('home');
  }
  function refresh() {
    if (!st) return;
    if (!st.moved) st.demo = !!S().demoShow;
    var c = set();
    if (!ok(c) || sig(c) !== st.sig) { bar.stop(); newSet(); startWord(); return; }
    render();
  }

  WU.views.sortit = {
    title: 'Sort It!',
    teacher: function () {
      if (!st) return null;
      var c = set(), sec = [], info = [];
      if (ok(c)) {
        var cur = st.words[st.i];
        if (cur) sec.push({ label: 'This word goes', text: (cur.side === 'L' ? '◀ ' + c.left : c.right + ' ▶'), huge: true });
        info.push({ label: c.left, text: split(c.lw).join(', ') });
        info.push({ label: c.right, text: split(c.rw).join(', ') });
        info.push({ label: 'Word', text: Math.min(st.i + 1, st.words.length) + ' / ' + st.words.length });
      }
      return { secret: sec, info: info };
    },
    help: function () { return [['Space', 'send the word to its group / next word / next set'], ['N', 'other set'], ['1 - 4', 'team point'], ['S', 'show / hide scores']]; },
    mount: function (el) {
      sh = gram.shell(el, 'sog', 'Sort It!', 'sortit-sb'); box = sh.box;
      st = { id: null, sig: '', words: [], i: 0, placed: false, demo: !!S().demoShow, moved: false };
      newSet(); startWord();
      if (document.fonts && document.fonts.ready) document.fonts.ready.then(function () { if (st) render(); });
      offContent = WU.on('content', refresh);
    },
    unmount: function () { bar.stop(); if (offContent) offContent(); if (sh) sh.destroy(); sh = box = st = null; },
    onKey: function (e) {
      if (sh.sb && sh.sb.onKey(e)) return true;
      if (e.code === 'Space') { e.preventDefault(); keyAction('SPACE'); return true; }
      var map = { n: 'N', s: 'S' }, k = map[e.key.toLowerCase()];
      if (k) { keyAction(k); return true; }
    }
  };
})();
