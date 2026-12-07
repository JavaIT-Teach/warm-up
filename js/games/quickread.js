/* Warm Up: QUICK READ (reading). A short text from the taught units is on the board while a time bar runs; then it
   vanishes. Statements about it come one by one: 3, 2, 1... SHOW! Everyone shows thumbs up (TRUE), thumbs down (FALSE)
   or a flat hand (NOT GIVEN, from Pre-Intermediate). Space reveals the answer and the words from the text that prove it.
   After the last statement the text comes back: the class reads it again and checks; a picked student reads it aloud.
   Keys: Space stop reading / show / answer / next, L look at the text again, N other text, P other student, S scores.
   Content: content/quickread.js through the edit layer (Edit mode, E). */
(function () {
  'use strict';
  var WU = window.WU, kit = WU.kit, gram = WU.gram;
  var MAXS = 5;
  var ANS = [['T', 'True'], ['F', 'False'], ['NG', 'Not given (the text does not say)']];

  var scr = kit.screen({
    game: 'quickread', title: 'Quick Read', content: function () { return WU.content.quickreadScreen; },
    fields: [
      { type: 'head', label: 'Reading' },
      { k: 'tag', label: 'Tag at the top (empty = hide)', type: 'text', max: 30 },
      { k: 'unitShow', label: 'Unit tag', type: 'bool' },
      { k: 'read', label: 'Task while the text is on the board', type: 'text', max: 60 },
      { k: 'readSec', label: 'Reading time (seconds, 0 = no bar)', type: 'num', min: 0, max: 300 },
      { type: 'head', label: 'Statements' },
      { k: 'gone', label: 'Line when the text vanishes', type: 'text', max: 60 },
      { k: 'show', label: 'Countdown line', type: 'text', max: 40 },
      { k: 'tLabel', label: 'TRUE label', type: 'text', max: 16 },
      { k: 'tHow', label: 'How to show TRUE', type: 'text', max: 24 },
      { k: 'fLabel', label: 'FALSE label', type: 'text', max: 16 },
      { k: 'fHow', label: 'How to show FALSE', type: 'text', max: 24 },
      { k: 'nLabel', label: 'NOT GIVEN label', type: 'text', max: 16 },
      { k: 'nHow', label: 'How to show NOT GIVEN', type: 'text', max: 24 },
      { k: 'ngShow', label: 'NOT GIVEN answer', type: 'bool', on: 'On', off: 'Off' },
      { k: 'proof', label: 'Label before the proof', type: 'text', max: 30 },
      { type: 'head', label: 'The end' },
      { k: 'done', label: 'Line when the text comes back', type: 'text', max: 60 },
      { k: 'ask', label: 'Who reads it aloud ({name} = the student)', type: 'text', max: 60 }
    ].concat(kit.demoFields)
  });
  var stFields = [];
  for (var i = 1; i <= MAXS; i++) {
    stFields.push({ type: 'head', label: 'Statement ' + i + (i > 2 ? ' (empty = not used)' : '') });
    stFields.push({ k: 's' + i, label: 'Statement', type: 'text', max: 120 });
    stFields.push({ k: 'a' + i, label: 'Answer', type: 'select', options: ANS });
    stFields.push({ k: 'e' + i, label: 'Proof from the text', type: 'text', max: 140 });
  }
  WU.registerList('quickread', 'texts', {
    gameTitle: 'Quick Read', label: 'Texts',
    defaults: function (l) { return WU.content.quickread[l].texts; },
    norm: function (r) {
      var o = { title: r.title || '', unit: r.unit || '', text: r.text || '' };
      for (var k = 1; k <= MAXS; k++) { o['s' + k] = r['s' + k] || ''; o['a' + k] = r['a' + k] || 'T'; o['e' + k] = r['e' + k] || ''; }
      return o;
    },
    fields: function () {
      return [{ k: 'title', label: 'Title', type: 'text', max: 50 }, { k: 'unit', label: 'Unit (tag)', type: 'text', max: 50 },
        { k: 'text', label: 'The text (3 to 6 sentences)', type: 'text', max: 700 }].concat(stFields);
    },
    blank: function () {
      return { title: 'My weekend', unit: '', text: 'On Saturday, I went to the park with my friends. We played football. Then we had pizza.',
        s1: 'He went to the park on Sunday.', a1: 'F', e1: 'On Saturday, I went to the park.', s2: 'They played football.', a2: 'T', e2: 'We played football.',
        s3: '', a3: 'T', e3: '', s4: '', a4: 'T', e4: '', s5: '', a5: 'T', e5: '' };
    }
  });

  // The used statements of a text: [{ n, k: 's1', s, a, e }]. Without NOT GIVEN (Screen text & timing), NG statements are skipped.
  function stmtsOf(t, ng) {
    var o = []; if (!t) return o;
    for (var k = 1; k <= MAXS; k++) {
      var s = String(t['s' + k] || '').trim(), a = String(t['a' + k] || 'T');
      if (!s || (a === 'NG' && ng === false)) continue;
      o.push({ n: k, s: s, a: a === 'F' || a === 'NG' ? a : 'T', e: String(t['e' + k] || '').trim() });
    }
    return o;
  }
  WU.engines = WU.engines || {};
  WU.engines.quickread = { stmtsOf: stmtsOf };

  var sh, box, st, offContent = null, deck = kit.deck(), bar = gram.bar();
  function S() { return scr.get(); }
  function ng() { return !!S().ngShow; }
  function pool() { return WU.list('quickread', 'texts', WU.state.level).filter(function (t) { return String(t.text || '').trim() && stmtsOf(t, ng()).length >= 2; }); }
  function text() { return WU.list('quickread', 'texts', WU.state.level).filter(function (t) { return t.id === st.id; })[0] || null; }
  function newText() { var t = deck(pool()); st.id = t ? t.id : null; st.k = 0; st.rev = false; st.look = false; st.who = null; st.phase = 'read'; }
  function labelOf(a) { var s = S(); return a === 'F' ? s.fLabel : a === 'NG' ? s.nLabel : s.tLabel; }

  function answers(cur) {
    var s = S(), list = [['T', 'tLabel', 'tHow', '👍'], ['F', 'fLabel', 'fHow', '👎']];
    if (s.ngShow) list.push(['NG', 'nLabel', 'nHow', '✋']);
    return '<div class="qrans">' + list.map(function (o) {
      var cls = cur ? (cur.a === o[0] ? ' right' : ' dim') : '';
      return '<div class="qra qr-' + o[0] + cls + '"><span class="qrem" data-ctrl>' + o[3] + '</span><b' + scr.ea(o[1]) + '>' + WU.esc(s[o[1]]) + '</b><i' + scr.ea(o[2]) + '>' + WU.esc(s[o[2]]) + '</i></div>';
    }).join('') + '</div>';
  }
  function render() {
    var s = S(), t = text(), ph = st.phase, h = '';
    h += '<div class="ghead">' + kit.chip(s.tag, scr.ea('tag'), '#ffe600') +
      (t && t.title ? '<div class="gpill qrtitle"' + WU.editAttr('quickread', 'texts', t.id, 'title') + '>' + WU.esc(t.title) + '</div>' : '') +
      (t && s.unitShow && t.unit && !(st.demo && s.demo) ? '<div class="gpill alt qrunit"' + WU.editAttr('quickread', 'texts', t.id, 'unit') + '>' + WU.esc(t.unit) + '</div>' : '') +
      (st.demo && s.demo ? '<div class="demo"' + scr.ea('demo') + '>' + WU.esc(s.demo) + '</div>' : '') + '</div>';
    if (ph === 'read') h += bar.html();
    if (!t) { h += '<div class="qrempty" data-ctrl>No texts for this level yet. Press E to add some.</div>'; box.querySelector('.layer').innerHTML = h; renderHints(); return; }
    var ss = stmtsOf(t, ng()), n = ss.length, txt = '<div class="qrtext"' + WU.editAttr('quickread', 'texts', t.id, 'text') + '>' + WU.esc(t.text) + '</div>';
    if (ph === 'read') {
      h += '<div class="qrpage">' + txt + '</div><div class="qrbottom"><div class="qrbig"' + scr.ea('read') + '>' + WU.esc(s.read) + '</div></div>';
    } else if (ph === 'q') {
      var c = ss[st.k];
      h += '<div class="qrside' + (st.look ? ' look' : '') + '">' + (st.look ? txt : '<div class="qrgone" data-auto>' + new Array(7).join('<i></i>') + '</div><div class="qrgl"' + scr.ea('gone') + '>' + WU.esc(s.gone) + '</div>') + '</div>';
      h += '<div class="qrmain"><div class="qrcount" data-auto>' + (st.k + 1) + ' / ' + n + '</div>' +
        '<div class="qrst"' + WU.editAttr('quickread', 'texts', t.id, 's' + c.n) + '>' + WU.esc(c.s) + '</div>';
      if (!st.rev) h += '<div class="qrshow"' + scr.ea('show') + '>' + WU.esc(s.show) + '</div>' + answers(null);
      else {
        h += answers(c) + '<div class="qrres"><div class="qrstamp qr-' + c.a + '"' + WU.editAttr('quickread', 'texts', t.id, 'a' + c.n) + '>' + WU.esc(labelOf(c.a)) + '</div>' +
          (c.e ? '<div class="qrproof"><span' + scr.ea('proof') + '>' + WU.esc(s.proof) + '</span> <b' + WU.editAttr('quickread', 'texts', t.id, 'e' + c.n) + '>' + WU.esc(c.e) + '</b></div>' : '') + '</div>';
      }
      h += '</div>';
    } else {
      h += '<div class="qrpage done">' + txt + '</div><div class="qrbottom col"><div class="qrbig"' + scr.ea('done') + '>' + WU.esc(s.done) + '</div>' + gram.who(s.ask, scr.ea('ask'), st.who) + '</div>';
    }
    box.querySelector('.layer').innerHTML = h;
    var tx = box.querySelector('.qrtext');
    if (tx) kit.fit(tx, ph === 'q' ? 34 : 54, 20);
    kit.fit(box.querySelector('.qrst'), 72, 32);
    kit.fit(box.querySelector('.qrproof'), 38, 22);
    if (ph === 'read') bar.redraw(box);
    kit.tap(box.querySelectorAll('.qrpage, .qrst, .qrans, .qrres'), function () { keyAction('SPACE'); });
    kit.tap(box.querySelectorAll('.qrside'), function () { keyAction('L'); });
    renderHints();
  }
  function renderHints() {
    var sc = WU.state.teams ? [['S', 'scores']] : [], ph = st.phase, hs, n = stmtsOf(text(), ng()).length;
    if (ph === 'read') hs = [['SPACE', 'hide the text'], ['N', 'other text'], ['Esc', 'home']];
    else if (ph === 'q') hs = [['SPACE', !st.rev ? 'answer' : st.k >= n - 1 ? 'text back' : 'next statement'], ['L', st.look ? 'hide the text' : 'look again'], ['N', 'other text'], ['Esc', 'home']];
    else hs = [['SPACE', 'next text'], ['P', 'other student'], ['Esc', 'home']];
    kit.hints(sh.root, hs.concat(sc), keyAction);
    kit.go(box, hs[0][1], function () { keyAction('SPACE'); });
  }

  /* ---------- flow ---------- */
  function startRead() {
    st.phase = 'read'; render();
    var sec = Math.max(0, Math.min(300, +S().readSec || 0));
    if (sec) bar.start(box, sec, function () { if (st && st.phase === 'read') { st.phase = 'q'; st.k = 0; st.rev = false; render(); } });
  }
  function step() {
    var n = stmtsOf(text(), ng()).length;
    if (st.phase === 'read') { bar.stop(); st.phase = 'q'; st.k = 0; st.rev = false; WU.sound.slam(); render(); return; }
    if (st.phase === 'q') {
      if (!st.rev) { st.rev = true; WU.sound.ding(); render(); return; }
      if (st.k < n - 1) { st.k++; st.rev = false; st.look = false; WU.sound.pop(); render(); return; }
      st.phase = 'done'; st.look = false; st.who = kit.student(); WU.sound.ding(); render(); return;
    }
    next();
  }
  function next() { bar.stop(); st.demo = false; newText(); WU.sound.pop(); startRead(); }
  function keyAction(k) {
    if (k === 'SPACE') { st.moved = true; step(); }
    else if (k === 'L') { if (st.phase === 'q') { st.look = !st.look; WU.sound.clack(); render(); } }
    else if (k === 'N') { st.moved = true; next(); }
    else if (k === 'P') { if (st.phase === 'done') { st.who = kit.student([st.who]); WU.sound.clack(); render(); } }
    else if (k === 'S') sh.toggleScores();
    else if (k === 'Esc') WU.go('home');
  }
  function refresh() {
    if (!st) return;
    if (!st.moved) st.demo = !!S().demoShow;
    var t = text();
    if (!t || stmtsOf(t, ng()).length < 2) { bar.stop(); newText(); startRead(); return; }
    st.k = Math.min(st.k, stmtsOf(t, ng()).length - 1);
    render();
  }

  WU.views.quickread = {
    title: 'Quick Read',
    teacher: function () {
      if (!st) return null;
      var t = text(), sec = [], info = [];
      if (t) {
        var ss = stmtsOf(t, ng());
        if (st.phase === 'q' && ss[st.k]) sec.push({ label: 'Answer now', text: labelOf(ss[st.k].a), huge: true });
        sec.push({ label: 'All the answers', html: ss.map(function (c, ix) { return '<b>' + (ix + 1) + ' ' + WU.esc(labelOf(c.a)) + '</b> ' + WU.esc(c.s) + (c.e ? '<br><i>' + WU.esc(c.e) + '</i>' : ''); }).join('<br>') });
        info.push({ label: 'The text', text: t.text });
        if (st.phase === 'q') info.push({ label: 'Statement', text: (st.k + 1) + ' / ' + ss.length });
      }
      if (st.who && st.phase === 'done') info.push({ label: 'Reads it aloud', text: st.who });
      return { secret: sec, info: info };
    },
    help: function () { return [['Space', 'hide the text / show the answer / next statement / next text'], ['L', 'look at the text again (L again hides it)'], ['N', 'other text'], ['P', 'other student (at the end)'], ['1 - 4', 'team point'], ['S', 'show / hide scores']]; },
    mount: function (el) {
      sh = gram.shell(el, 'qrg', 'Quick Read', 'quickread-sb'); box = sh.box;
      st = { phase: 'read', id: null, k: 0, rev: false, look: false, demo: !!S().demoShow, who: null, moved: false };
      newText(); startRead();
      if (document.fonts && document.fonts.ready) document.fonts.ready.then(function () { if (st) render(); });
      offContent = WU.on('content', refresh);
    },
    unmount: function () { bar.stop(); if (offContent) offContent(); if (sh) sh.destroy(); sh = box = st = null; },
    onKey: function (e) {
      if (sh.sb && sh.sb.onKey(e)) return true;
      if (e.code === 'Space') { e.preventDefault(); keyAction('SPACE'); return true; }
      var map = { l: 'L', n: 'N', p: 'P', s: 'S' }, k = map[e.key.toLowerCase()];
      if (k) { keyAction(k); return true; }
    }
  };
})();
