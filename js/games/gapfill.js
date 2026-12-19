/* Warm Up: FILL THE GAPS (reading + grammar). A short text from the taught units with numbered gaps, and a word bank: the
   missing words plus one or two that fit nowhere. Pairs read and write 1, 2, 3... on paper while the time bar runs.
   Then students come to the board: tap a word in the bank, then tap its gap (or the gap first). Right: it stays in the
   gap. Wrong: it shakes and goes back. Space fills the next gap for the class. When every gap is full, the class reads
   the text aloud.
   Keys: Space read / fill the next gap / next text, tap a word + tap a gap = place it, A fill every gap, N other text,
   P pick a student, S scores, 1 - 4 team point.
   Content: content/gapfill.js through the edit layer (Edit mode, E). */
(function () {
  'use strict';
  var WU = window.WU, kit = WU.kit, gram = WU.gram;

  var scr = kit.screen({
    game: 'gapfill', title: 'Fill the Gaps', content: function () { return WU.content.gapfillScreen; },
    fields: [
      { type: 'head', label: 'Card' },
      { k: 'tag', label: 'Tag at the top (empty = hide)', type: 'text', max: 30 },
      { k: 'unitShow', label: 'Unit tag', type: 'bool' },
      { k: 'task', label: 'Task line (reading time)', type: 'text', max: 80 },
      { k: 'readSec', label: 'Seconds to read and write (0 = no time bar)', type: 'num', min: 0, max: 300 },
      { type: 'head', label: 'Word bank' },
      { k: 'bankLabel', label: 'Label of the word bank', type: 'text', max: 16 },
      { k: 'extraNote', label: 'Note under the bank', type: 'text', max: 60 },
      { type: 'head', label: 'At the board' },
      { k: 'place', label: 'Task line (at the board)', type: 'text', max: 80 },
      { k: 'right', label: 'Stamp: right', type: 'text', max: 20 },
      { k: 'wrong', label: 'Stamp: wrong', type: 'text', max: 20 },
      { k: 'done', label: 'Line when every gap is full', type: 'text', max: 70 }
    ].concat(kit.demoFields)
  });
  WU.registerList('gapfill', 'texts', {
    gameTitle: 'Fill the Gaps', label: 'Texts',
    defaults: function (l) { return WU.content.gapfill[l].texts; },
    norm: function (r) { return { unit: r.unit || '', title: r.title || '', text: r.text || '', extra: r.extra || '' }; },
    fields: function () {
      return [{ k: 'unit', label: 'Unit (tag)', type: 'text', max: 50 }, { k: 'title', label: 'Title', type: 'text', max: 40 },
        { k: 'text', label: 'Text: [brackets] round each missing word; other right answers after | ([if|whether])', type: 'area', max: 420 },
        { k: 'extra', label: 'Extra words for the bank that fit no gap (comma between)', type: 'text', max: 60 }];
    },
    blank: function () { return { unit: '', title: 'My room', text: "This is my room. [There's] a bed. [There are] two windows.", extra: 'is' }; }
  });

  // Parse "text [gap|alt] text": parts = [{ t: 'text' } | { g: index, ans: 'gap', alts: [...] }].
  function parse(text) {
    var parts = [], gaps = [], re = /\[([^\]]+)\]/g, last = 0, m, s = String(text || '');
    while ((m = re.exec(s))) {
      if (m.index > last) parts.push({ t: s.slice(last, m.index) });
      var alts = m[1].split('|').map(function (x) { return x.trim(); }).filter(Boolean);
      if (alts.length) { parts.push({ g: gaps.length, ans: alts[0], alts: alts }); gaps.push({ ans: alts[0], alts: alts }); }
      last = re.lastIndex;
    }
    if (last < s.length) parts.push({ t: s.slice(last) });
    return { parts: parts, gaps: gaps };
  }
  function extras(t) { return String(t && t.extra || '').split(',').map(function (x) { return x.trim(); }).filter(Boolean); }
  function norm(w) { return String(w || '').toLowerCase().replace(/[‘’ʼ`]/g, "'").replace(/\s+/g, ' ').trim(); }
  function fits(word, gap) { return gap.alts.some(function (a) { return norm(a) === norm(word); }); }
  function ok(t) { var n = parse(t && t.text).gaps.length; return n >= 2 && n <= 8; }
  // The bank: every gap word plus the extra words, mixed (the same mix while the text is on screen).
  function bankOf(t) { return WU.shuffle(parse(t.text).gaps.map(function (g) { return g.ans; }).concat(extras(t))); }
  WU.engines = WU.engines || {};
  WU.engines.gapfill = { ok: ok, parse: parse, extras: extras, fits: fits, bankOf: bankOf };

  var sh, box, st, offContent = null, deck = kit.deck(), bar = gram.bar();
  function S() { return scr.get(); }
  function pool() { return WU.list('gapfill', 'texts', WU.state.level).filter(ok); }
  function text() { return WU.list('gapfill', 'texts', WU.state.level).filter(function (t) { return t.id === st.id; })[0] || null; }
  function newText() {
    bar.stop(); var t = deck(pool());
    st.id = t ? t.id : null; st.src = t ? t.text + '|' + t.extra : ''; st.bank = t ? bankOf(t) : [];
    st.placed = {}; st.used = {}; st.sel = null; st.selGap = null; st.phase = 'ready'; st.flash = null; st.who = null;
  }
  function nGaps() { return parse(text() && text().text).gaps.length; }
  function nPlaced() { return Object.keys(st.placed).length; }

  function render() {
    var s = S(), t = text(), ph = st.phase, h = '';
    var demo = st.demo && s.demo;
    h += '<div class="ghead">' + kit.chip(s.tag, scr.ea('tag'), '#7a5cff') +
      (t && s.unitShow && t.unit && !demo ? '<div class="gpill alt gfunit"' + WU.editAttr('gapfill', 'texts', t.id, 'unit') + '>' + WU.esc(t.unit) + '</div>' : '') +
      (demo ? '<div class="demo"' + scr.ea('demo') + '>' + WU.esc(s.demo) + '</div>' : '') + '</div>';
    if (ph === 'read' && +s.readSec) h += bar.html();
    if (!t) { h += '<div class="gfempty" data-ctrl>No texts for this level yet. Press E to add some.</div>'; box.querySelector('.layer').innerHTML = h; renderHints(); return; }
    var P = parse(t.text);
    h += '<div class="gfmain"><div class="gftitle"' + WU.editAttr('gapfill', 'texts', t.id, 'title') + '>' + WU.esc(t.title) + '</div>';
    h += '<div class="gftext"' + WU.editAttr('gapfill', 'texts', t.id, 'text') + '>';
    P.parts.forEach(function (p) {
      if (p.t != null) { h += WU.esc(p.t); return; }
      var full = st.placed[p.g] != null, lit = st.flash && st.flash.g === p.g;
      h += '<span class="gfgap' + (full ? ' full' : '') + (st.selGap === p.g ? ' sel' : '') + (lit ? ' ' + st.flash.c : '') + '" data-g="' + p.g + '">' +
        '<b class="gfn" data-auto>' + (p.g + 1) + '</b>' + (full ? '<span class="gfw" data-auto>' + WU.esc(st.bank[st.placed[p.g]]) + '</span>' : '<span class="gfe" data-ctrl></span>') + '</span>';
    });
    h += '</div></div><div class="gfside">';
    h += '<div class="gfbl"' + scr.ea('bankLabel') + '>' + WU.esc(s.bankLabel) + '</div><div class="gfbank">';
    st.bank.forEach(function (w, i) {
      h += '<div class="gfchip' + (st.used[i] ? ' used' : '') + (st.sel === i ? ' sel' : '') + (st.flash && st.flash.b === i ? ' ' + st.flash.c : '') + '" data-b="' + i + '"><span data-auto>' + WU.esc(w) + '</span></div>';
    });
    h += '</div>';
    if (extras(t).length) h += '<div class="gfnote"' + scr.ea('extraNote') + '>' + WU.esc(s.extraNote) + '</div>';
    if (ph === 'ready' || ph === 'read') h += '<div class="gfsay"' + scr.ea('task') + '>' + WU.esc(s.task) + '</div>';
    else if (ph === 'place') h += '<div class="gfsay"' + scr.ea('place') + '>' + WU.esc(s.place) + '</div>';
    else h += '<div class="gfsay hot"' + scr.ea('done') + '>' + WU.esc(s.done) + '</div>';
    if (st.flash && st.flash.c === 'ok') h += '<div class="gfstamp ok"' + scr.ea('right') + '>' + WU.esc(s.right) + '</div>';
    else if (st.flash && st.flash.c === 'no') h += '<div class="gfstamp no"' + scr.ea('wrong') + '>' + WU.esc(s.wrong) + '</div>';
    if (st.who) h += '<div class="gfwho" data-auto>' + WU.esc(st.who) + '</div>';
    h += '</div>';
    box.querySelector('.layer').innerHTML = h;
    kit.fit(box.querySelector('.gftext'), 50, 24);
    kit.fit(box.querySelector('.gftitle'), 56, 28);
    box.querySelectorAll('.gfsay').forEach(function (el) { kit.fit(el, 38, 20); });
    box.querySelectorAll('.gfchip span').forEach(function (el) { kit.fit(el, 38, 18); });
    if (ph === 'read') bar.redraw(box);
    kit.tap(box.querySelectorAll('.gfchip'), function (el) { tapWord(+el.getAttribute('data-b')); });
    kit.tap(box.querySelectorAll('.gfgap'), function (el) { tapGap(+el.getAttribute('data-g')); });
    renderHints();
  }
  function hintList() {
    var ph = st.phase;
    if (ph === 'ready') return [['SPACE', +S().readSec ? 'start reading' : 'start'], ['N', 'other text'], ['Esc', 'home']];
    if (ph === 'read') return [['SPACE', 'to the board'], ['N', 'other text'], ['Esc', 'home']];
    if (ph === 'place') return [['SPACE', 'fill gap ' + (firstEmpty() + 1)], ['A', 'fill all'], ['P', 'pick a student'], ['N', 'other text'], ['Esc', 'home']];
    return [['SPACE', 'next text'], ['P', 'pick a student'], ['Esc', 'home']];
  }
  function renderHints() {
    var hs = hintList().concat(WU.state.teams ? [['S', 'scores']] : []);
    kit.hints(sh.root, hs, keyAction);
    kit.go(box, hs[0][1], function () { keyAction('SPACE'); });
  }

  /* ---------- flow ---------- */
  function firstEmpty() { for (var g = 0; g < nGaps(); g++) if (st.placed[g] == null) return g; return -1; }
  function read() {
    st.moved = true;
    if (+S().readSec) { st.phase = 'read'; WU.sound.slam(); render(); bar.start(box, +S().readSec, function () { if (st && st.phase === 'read') place(); }); }
    else place();
  }
  function place() { bar.stop(); st.phase = 'place'; WU.sound.clack(); render(); }
  function flash(f) { st.flash = f; clearTimeout(st.ft); st.ft = setTimeout(function () { if (st) { st.flash = null; render(); } }, 1200); }
  function put(b, g) {
    var gap = parse(text().text).gaps[g];
    st.sel = null; st.selGap = null;
    if (gap && fits(st.bank[b], gap)) { st.placed[g] = b; st.used[b] = true; WU.sound.ding(); flash({ g: g, b: b, c: 'ok' }); }
    else { WU.sound.beep(260); flash({ g: g, b: b, c: 'no' }); }
    if (nPlaced() >= nGaps()) st.phase = 'done';
    render();
  }
  function tapWord(b) {
    if (st.phase === 'ready' || st.phase === 'read') place();
    if (st.phase !== 'place' || st.used[b]) return;
    if (st.selGap != null) { put(b, st.selGap); return; }
    st.sel = st.sel === b ? null : b; WU.sound.pop(); render();
  }
  function tapGap(g) {
    if (st.phase === 'ready' || st.phase === 'read') place();
    if (st.phase !== 'place' || st.placed[g] != null) return;
    if (st.sel != null) { put(st.sel, g); return; }
    st.selGap = st.selGap === g ? null : g; WU.sound.pop(); render();
  }
  // Space at the board: the right word goes into the next empty gap (the first free bank word that fits).
  function fillNext() {
    var g = firstEmpty(); if (g < 0) return;
    var gap = parse(text().text).gaps[g], b = -1;
    st.bank.forEach(function (w, i) { if (b < 0 && !st.used[i] && fits(w, gap)) b = i; });
    if (b < 0) return;
    put(b, g);
  }
  function step() {
    var ph = st.phase;
    if (ph === 'ready') { read(); return; }
    if (ph === 'read') { place(); return; }
    if (ph === 'place') { fillNext(); return; }
    st.demo = false; newText(); WU.sound.pop(); render();
  }
  function keyAction(k) {
    if (k === 'SPACE') step();
    else if (k === 'A') { if (st.phase === 'place' || st.phase === 'read') { st.phase = 'place'; bar.stop(); var guard = 0; while (st.phase === 'place' && guard++ < 12) fillNext(); } }
    else if (k === 'N') { st.moved = true; st.demo = false; newText(); WU.sound.pop(); render(); }
    else if (k === 'P') { st.who = kit.student(st.who ? [st.who] : []); WU.sound.clack(); render(); }
    else if (k === 'S') sh.toggleScores();
    else if (k === 'Esc') WU.go('home');
  }
  function refresh() {
    if (!st) return;
    if (!st.moved) st.demo = !!S().demoShow;
    var t = text();
    if (!ok(t)) newText();
    else if (t.text + '|' + t.extra !== st.src) { st.src = t.text + '|' + t.extra; st.bank = bankOf(t); st.placed = {}; st.used = {}; st.sel = st.selGap = null; if (st.phase === 'done') st.phase = 'place'; }
    render();
  }

  WU.views.gapfill = {
    title: 'Fill the Gaps',
    teacher: function () {
      if (!st) return null;
      var t = text(), sec = [], info = [];
      if (t) {
        sec.push({ label: 'Answers', text: parse(t.text).gaps.map(function (g, i) { return (i + 1) + ' ' + g.alts.join(' / '); }).join('  ·  '), big: true });
        if (extras(t).length) info.push({ label: 'Extra words (fit no gap)', text: extras(t).join(', ') });
        info.push({ label: 'Gaps filled', text: nPlaced() + ' / ' + nGaps() });
      }
      if (st.who) info.push({ label: 'Picked', text: st.who });
      return { secret: sec, info: info };
    },
    help: function () {
      return [['Space', 'start reading / fill the next gap / next text'], ['Tap a word, then a gap', 'place it (wrong = it goes back)'],
        ['A', 'fill every gap'], ['N', 'other text'], ['P', 'pick a student'], ['1 - 4', 'team point'], ['S', 'show / hide scores']];
    },
    mount: function (el) {
      sh = gram.shell(el, 'gfg', 'Fill the Gaps', 'gapfill-sb'); box = sh.box;
      st = { phase: 'ready', id: null, bank: [], placed: {}, used: {}, sel: null, selGap: null, demo: !!S().demoShow, who: null, moved: false, flash: null };
      newText(); render();
      if (document.fonts && document.fonts.ready) document.fonts.ready.then(function () { if (st) render(); });
      offContent = WU.on('content', refresh);
    },
    unmount: function () { bar.stop(); if (st) clearTimeout(st.ft); if (offContent) offContent(); if (sh) sh.destroy(); sh = box = st = null; },
    onKey: function (e) {
      if (sh.sb && sh.sb.onKey(e)) return true;
      if (e.code === 'Space') { e.preventDefault(); keyAction('SPACE'); return true; }
      var map = { a: 'A', n: 'N', p: 'P', s: 'S' }, k = map[e.key.toLowerCase()];
      if (k) { keyAction(k); return true; }
    }
  };
})();
