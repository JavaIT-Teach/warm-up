/* Warm Up: RUNNING DICTATION (reading + writing). A short text from the taught units is hidden on the board. In each team
   one RUNNER faces the board, one WRITER sits with their back to it. PEEK (Space) shows the whole text for a few seconds:
   runners read and remember, then tell their writer, who writes. Swap roles after every peek. A tap on one hidden line
   peeks at that line only. When the peeks are used up (or C), the lines come back one by one: teams check their spelling.
   Keys: Space peek / check the next line / next text, tap a line = peek at that line, C check now, N other text,
   P pick a student to read, S scores, 1 - 4 team point.
   Content: content/dictation.js through the edit layer (Edit mode, E). */
(function () {
  'use strict';
  var WU = window.WU, kit = WU.kit, gram = WU.gram;

  var scr = kit.screen({
    game: 'dictation', title: 'Running Dictation', content: function () { return WU.content.dictationScreen; },
    fields: [
      { type: 'head', label: 'Card' },
      { k: 'tag', label: 'Tag at the top (empty = hide)', type: 'text', max: 30 },
      { k: 'unitShow', label: 'Unit tag', type: 'bool' },
      { k: 'ready', label: 'Line before the first peek', type: 'text', max: 70 },
      { k: 'roles', label: 'Roles line', type: 'text', max: 90 },
      { type: 'head', label: 'Peeks' },
      { k: 'peekSec', label: 'Seconds the text shows for a peek', type: 'num', min: 2, max: 30 },
      { k: 'peeks', label: 'Peeks per text (1-10)', type: 'num', min: 1, max: 10 },
      { k: 'peekLabel', label: 'Label of the peek counter', type: 'text', max: 12 },
      { k: 'swap', label: 'Line after a peek', type: 'text', max: 70 },
      { k: 'hidden', label: 'Word on a hidden line', type: 'text', max: 16 },
      { type: 'head', label: 'Check' },
      { k: 'check', label: 'Line while checking', type: 'text', max: 70 },
      { k: 'winner', label: 'Line at the end', type: 'text', max: 50 }
    ].concat(kit.demoFields)
  });
  WU.registerList('dictation', 'texts', {
    gameTitle: 'Running Dictation', label: 'Texts',
    defaults: function (l) { return WU.content.dictation[l].texts; },
    norm: function (r) { return { unit: r.unit || '', title: r.title || '', l1: r.l1 || '', l2: r.l2 || '', l3: r.l3 || '', l4: r.l4 || '', l5: r.l5 || '' }; },
    fields: function () {
      return [{ k: 'unit', label: 'Unit (tag)', type: 'text', max: 50 }, { k: 'title', label: 'Title', type: 'text', max: 40 },
        { k: 'l1', label: 'Line 1', type: 'text', max: 80 }, { k: 'l2', label: 'Line 2', type: 'text', max: 80 }, { k: 'l3', label: 'Line 3', type: 'text', max: 80 },
        { k: 'l4', label: 'Line 4 (empty = none)', type: 'text', max: 80 }, { k: 'l5', label: 'Line 5 (empty = none)', type: 'text', max: 80 }];
    },
    blank: function () { return { unit: '', title: 'My bag', l1: 'This is my bag.', l2: "I've got a wallet.", l3: "I haven't got a phone.", l4: '', l5: '' }; }
  });

  // The lines in use: [{ k: 'l1', text }].
  function linesOf(t) { var o = []; for (var k = 1; k <= 5; k++) { var s = String(t && t['l' + k] || '').trim(); if (s) o.push({ k: 'l' + k, text: s }); } return o; }
  function ok(t) { return linesOf(t).length >= 3; }
  function nPeeks(S) { return Math.max(1, Math.min(10, Math.round(+S.peeks || 5))); }
  function peekSec(S) { return Math.max(2, Math.min(30, +S.peekSec || 7)); }
  WU.engines = WU.engines || {};
  WU.engines.dictation = { ok: ok, linesOf: linesOf, nPeeks: nPeeks, peekSec: peekSec };

  var sh, box, st, offContent = null, deck = kit.deck(), bar = gram.bar();
  function S() { return scr.get(); }
  function pool() { return WU.list('dictation', 'texts', WU.state.level).filter(ok); }
  function text() { return WU.list('dictation', 'texts', WU.state.level).filter(function (t) { return t.id === st.id; })[0] || null; }
  function newText() { bar.stop(); var t = deck(pool()); st.id = t ? t.id : null; st.phase = 'ready'; st.used = 0; st.only = -1; st.r = 0; st.who = null; }

  function render() {
    var s = S(), t = text(), ph = st.phase, h = '', max = nPeeks(s);
    var demo = st.demo && s.demo;
    h += '<div class="ghead">' + kit.chip(s.tag, scr.ea('tag'), '#33c24d') +
      (t && s.unitShow && t.unit && !demo ? '<div class="gpill alt rdunit"' + WU.editAttr('dictation', 'texts', t.id, 'unit') + '>' + WU.esc(t.unit) + '</div>' : '') +
      (demo ? '<div class="demo"' + scr.ea('demo') + '>' + WU.esc(s.demo) + '</div>' : '') + '</div>';
    if (ph === 'peek') h += bar.html();
    if (!t) { h += '<div class="rdempty" data-ctrl>No texts for this level yet. Press E to add some.</div>'; box.querySelector('.layer').innerHTML = h; renderHints(); return; }
    var ls = linesOf(t);
    h += '<div class="rdmain"><div class="rdtitle"' + WU.editAttr('dictation', 'texts', t.id, 'title') + '>' + WU.esc(t.title) + '</div><div class="rdlines">';
    ls.forEach(function (ln, i) {
      var open = (ph === 'peek' && (st.only < 0 || st.only === i)) || ((ph === 'check' || ph === 'done') && i < st.r);
      h += '<div class="rdline' + (open ? ' open' : '') + (ph === 'check' && i === st.r ? ' next' : '') + '" data-i="' + i + '"><span class="rdnum" data-auto>' + (i + 1) + '</span>';
      if (open) h += '<span class="rdtext"' + WU.editAttr('dictation', 'texts', t.id, ln.k) + '>' + WU.esc(ln.text) + '</span>';
      else {
        // Grey blocks, one per word: the runners see how long the line is, not what it says.
        h += '<span class="rdcover" data-ctrl>' + ln.text.split(/\s+/).map(function (w) { return '<i style="width:' + Math.min(220, 18 + w.length * 20) + 'px"></i>'; }).join('') +
          '<span class="rdhid"' + scr.ea('hidden') + '>' + WU.esc(s.hidden) + '</span></span>';
      }
      h += '</div>';
    });
    h += '</div></div><div class="rdside">';
    h += '<div class="rdcount"><span class="rdcl"' + scr.ea('peekLabel') + '>' + WU.esc(s.peekLabel) + '</span><span class="rdcn" data-auto>' + st.used + ' / ' + max + '</span></div>';
    h += '<div class="rdroles"' + scr.ea('roles') + '>' + WU.esc(s.roles) + '</div>';
    if (ph === 'ready') h += '<div class="rdsay"' + scr.ea('ready') + '>' + WU.esc(s.ready) + '</div>';
    else if (ph === 'hidden') h += '<div class="rdsay hot"' + scr.ea('swap') + '>' + WU.esc(s.swap) + '</div>';
    else if (ph === 'check') h += '<div class="rdsay"' + scr.ea('check') + '>' + WU.esc(s.check) + '</div>';
    else if (ph === 'done') h += '<div class="rdsay hot"' + scr.ea('winner') + '>' + WU.esc(s.winner) + '</div>';
    if (st.who) h += '<div class="rdwho" data-auto>' + WU.esc(st.who) + '</div>';
    h += '</div>';
    box.querySelector('.layer').innerHTML = h;
    box.querySelectorAll('.rdtext').forEach(function (el) { kit.fit(el, 52, 26); });
    kit.fit(box.querySelector('.rdtitle'), 60, 30);
    box.querySelectorAll('.rdsay').forEach(function (el) { kit.fit(el, 42, 22); });
    kit.fit(box.querySelector('.rdroles'), 32, 20);
    if (ph === 'peek') bar.redraw(box);
    kit.tap(box.querySelectorAll('.rdline'), function (el) { tapLine(+el.getAttribute('data-i')); });
    renderHints();
  }
  function hintList() {
    var ph = st.phase, left = st.used < nPeeks(S());
    if (ph === 'ready' || ph === 'hidden') return left ? [['SPACE', 'peek'], ['C', 'check now'], ['N', 'other text'], ['Esc', 'home']] : [['SPACE', 'check'], ['N', 'other text'], ['Esc', 'home']];
    if (ph === 'peek') return [['SPACE', 'hide now'], ['Esc', 'home']];
    if (ph === 'check') return [['SPACE', 'line ' + (st.r + 1)], ['P', 'pick a student'], ['Esc', 'home']];
    return [['SPACE', 'next text'], ['P', 'pick a student'], ['Esc', 'home']];
  }
  function renderHints() {
    var hs = hintList().concat(WU.state.teams ? [['S', 'scores']] : []);
    kit.hints(sh.root, hs, keyAction);
    kit.go(box, hs[0][1], function () { keyAction('SPACE'); });
  }

  /* ---------- flow ---------- */
  function peek(only) {
    if (st.used >= nPeeks(S())) return;
    st.used++; st.only = only; st.phase = 'peek'; st.moved = true; WU.sound.slam(); render();
    bar.start(box, peekSec(S()), function () { if (st && st.phase === 'peek') hide(); });
  }
  function hide() { bar.stop(); st.phase = 'hidden'; st.only = -1; WU.sound.clack(); render(); }
  function check() { bar.stop(); st.phase = 'check'; st.r = 0; st.only = -1; WU.sound.ding(); render(); }
  function tapLine(i) {
    var ph = st.phase;
    if ((ph === 'ready' || ph === 'hidden') && st.used < nPeeks(S())) peek(i);
    else if (ph === 'check') { st.r = Math.max(st.r, i + 1); nextLine(); }
    else keyAction('SPACE');
  }
  function nextLine() { if (st.r >= linesOf(text()).length) st.phase = 'done'; WU.sound.pop(); render(); }
  function step() {
    var ph = st.phase;
    if (ph === 'ready' || ph === 'hidden') { if (st.used < nPeeks(S())) peek(-1); else check(); return; }
    if (ph === 'peek') { hide(); return; }
    if (ph === 'check') { st.r++; nextLine(); return; }
    st.demo = false; newText(); WU.sound.pop(); render();
  }
  function keyAction(k) {
    if (k === 'SPACE') step();
    else if (k === 'C') { if (st.phase === 'ready' || st.phase === 'hidden' || st.phase === 'peek') check(); }
    else if (k === 'N') { st.moved = true; st.demo = false; newText(); WU.sound.pop(); render(); }
    else if (k === 'P') { if (st.phase === 'check' || st.phase === 'done') { st.who = kit.student(st.who ? [st.who] : []); WU.sound.clack(); render(); } }
    else if (k === 'S') sh.toggleScores();
    else if (k === 'Esc') WU.go('home');
  }
  function refresh() {
    if (!st) return;
    if (!st.moved) st.demo = !!S().demoShow;
    if (!ok(text())) newText();
    render();
  }

  WU.views.dictation = {
    title: 'Running Dictation',
    teacher: function () {
      if (!st) return null;
      var t = text(), sec = [], info = [];
      if (t) {
        sec.push({ label: t.title || 'The text', text: linesOf(t).map(function (l, i) { return (i + 1) + '. ' + l.text; }).join('  ') });
        info.push({ label: 'Peeks', text: st.used + ' / ' + nPeeks(S()) });
      }
      if (st.who) info.push({ label: 'Reads their text', text: st.who });
      return { secret: sec, info: info };
    },
    help: function () {
      return [['Space', 'peek (the text shows for a few seconds) / check the next line / next text'], ['Tap a hidden line', 'peek at that line only'],
        ['C', 'check now'], ['N', 'other text'], ['P', 'pick a student to read (when checking)'], ['1 - 4', 'team point'], ['S', 'show / hide scores']];
    },
    mount: function (el) {
      sh = gram.shell(el, 'rdg', 'Running Dictation', 'dictation-sb'); box = sh.box;
      st = { phase: 'ready', id: null, used: 0, only: -1, r: 0, demo: !!S().demoShow, who: null, moved: false };
      newText(); render();
      if (document.fonts && document.fonts.ready) document.fonts.ready.then(function () { if (st) render(); });
      offContent = WU.on('content', refresh);
    },
    unmount: function () { bar.stop(); if (offContent) offContent(); if (sh) sh.destroy(); sh = box = st = null; },
    onKey: function (e) {
      if (sh.sb && sh.sb.onKey(e)) return true;
      if (e.code === 'Space') { e.preventDefault(); keyAction('SPACE'); return true; }
      var map = { c: 'C', n: 'N', p: 'P', s: 'S' }, k = map[e.key.toLowerCase()];
      if (k) { keyAction(k); return true; }
    }
  };
})();
