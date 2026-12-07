/* Warm Up: QUESTION MAKER (writing + grammar). The board shows an ANSWER with one part marked; everyone writes the
   question it answers before the time bar runs out. Space shows the model question; a picked student reads theirs.
   Keys: Space stop writing / show the question / next, H first word of the question, N other answer, P other student, S scores.
   Content: content/qmaker.js through the edit layer (Edit mode, E). */
(function () {
  'use strict';
  var WU = window.WU, kit = WU.kit, gram = WU.gram;

  var scr = kit.screen({
    game: 'qmaker', title: 'Question Maker', content: function () { return WU.content.qmakerScreen; },
    fields: [
      { type: 'head', label: 'Card' },
      { k: 'tag', label: 'Tag at the top (empty = hide)', type: 'text', max: 30 },
      { k: 'unitShow', label: 'Unit tag', type: 'bool' },
      { k: 'focusShow', label: 'Grammar tag', type: 'bool' },
      { k: 'ansLabel', label: 'Label above the answer', type: 'text', max: 24 },
      { k: 'task', label: 'Task while students write', type: 'text', max: 60 },
      { k: 'writeSec', label: 'Writing time (seconds, 0 = no bar)', type: 'num', min: 0, max: 300 },
      { k: 'hint', label: 'Hint label (H key)', type: 'text', max: 30 },
      { type: 'head', label: 'Answer' },
      { k: 'qLabel', label: 'Label above the question', type: 'text', max: 24 },
      { k: 'ask', label: 'Who reads theirs ({name} = the student)', type: 'text', max: 60 },
      { k: 'check', label: 'Checklist line', type: 'text', max: 80 }
    ].concat(kit.demoFields)
  });
  WU.registerList('qmaker', 'items', {
    gameTitle: 'Question Maker', label: 'Answers',
    defaults: function (l) { return WU.content.qmaker[l].items; },
    norm: function (r) { return { unit: r.unit || '', ans: r.ans || '', q: r.q || '', focus: r.focus || '' }; },
    fields: function () {
      return [{ k: 'ans', label: 'The answer ([brackets] = the part the question asks about)', type: 'text', max: 140 },
        { k: 'q', label: 'The question (other right questions after " | ")', type: 'text', max: 240 },
        { k: 'focus', label: 'Grammar point (tag)', type: 'text', max: 50 },
        { k: 'unit', label: 'Unit (tag)', type: 'text', max: 50 }];
    },
    blank: function () { return { unit: '', ans: 'I live [in Tashkent].', q: 'Where do you live?', focus: 'Wh- questions' }; }
  });

  function qs(it) { return String(it && it.q || '').split('|').map(function (x) { return x.trim(); }).filter(Boolean); }
  function ok(it) { return !!(it && String(it.ans || '').trim() && qs(it).length); }
  // The answer as HTML: [part] highlighted.
  function ansHtml(t) { return WU.esc(String(t || '')).replace(/\[([^\]]*)\]/g, '<mark>$1</mark>'); }
  function plain(t) { return String(t || '').replace(/[\[\]]/g, ''); }
  WU.engines = WU.engines || {};
  WU.engines.qmaker = { qs: qs, ok: ok, ansHtml: ansHtml, plain: plain };

  var sh, box, st, offContent = null, deck = kit.deck(), bar = gram.bar();
  function S() { return scr.get(); }
  function pool() { return WU.list('qmaker', 'items', WU.state.level).filter(ok); }
  function item() { return WU.list('qmaker', 'items', WU.state.level).filter(function (x) { return x.id === st.id; })[0] || null; }
  function newItem() { var it = deck(pool()); st.id = it ? it.id : null; st.phase = 'write'; st.hint = false; st.who = null; }

  function render() {
    var s = S(), it = item(), ph = st.phase, h = '';
    h += '<div class="ghead">' + kit.chip(s.tag, scr.ea('tag'), '#00e5c7') +
      (it && s.focusShow && it.focus ? '<div class="gpill qmfocus"' + WU.editAttr('qmaker', 'items', it.id, 'focus') + '>' + WU.esc(it.focus) + '</div>' : '') +
      (it && s.unitShow && it.unit && !(st.demo && s.demo) ? '<div class="gpill alt qmunit"' + WU.editAttr('qmaker', 'items', it.id, 'unit') + '>' + WU.esc(it.unit) + '</div>' : '') +
      (st.demo && s.demo ? '<div class="demo"' + scr.ea('demo') + '>' + WU.esc(s.demo) + '</div>' : '') + '</div>';
    if (ph === 'write') h += bar.html();
    if (!ok(it)) { h += '<div class="qmempty" data-ctrl>No answers for this level yet. Press E to add some.</div>'; box.querySelector('.layer').innerHTML = h; renderHints(); return; }
    var q = qs(it)[0];
    h += '<div class="qmans"><div class="qml"' + scr.ea('ansLabel') + '>' + WU.esc(s.ansLabel) + '</div>' +
      '<div class="qmat"' + WU.editAttr('qmaker', 'items', it.id, 'ans') + '>' + ansHtml(it.ans) + '</div></div>';
    h += '<div class="qmq' + (ph === 'reveal' ? ' open' : '') + '"><div class="qml"' + scr.ea('qLabel') + '>' + WU.esc(s.qLabel) + '</div>';
    if (ph === 'reveal') h += '<div class="qmqt"' + WU.editAttr('qmaker', 'items', it.id, 'q') + '>' + WU.esc(q) + '</div>';
    else h += '<div class="qmlines" data-auto><i></i><b>?</b></div>' +
      (st.hint ? '<div class="qmhint"><span' + scr.ea('hint') + '>' + WU.esc(s.hint) + '</span> <b data-auto>' + WU.esc(q.split(/\s+/)[0]) + '...</b></div>' : '');
    h += '</div><div class="qmbottom">';
    if (ph === 'write') h += '<div class="qmbig"' + scr.ea('task') + '>' + WU.esc(s.task) + '</div>';
    else h += gram.who(s.ask, scr.ea('ask'), st.who) + (s.check ? '<div class="qmcheck"' + scr.ea('check') + '>' + WU.esc(s.check) + '</div>' : '');
    h += '</div>';
    box.querySelector('.layer').innerHTML = h;
    kit.fit(box.querySelector('.qmat'), 76, 34);
    kit.fit(box.querySelector('.qmqt'), 76, 34);
    if (ph === 'write') bar.redraw(box);
    kit.tap(box.querySelectorAll('.qmans, .qmq'), function () { keyAction('SPACE'); });
    renderHints();
  }
  function renderHints() {
    var sc = WU.state.teams ? [['S', 'scores']] : [], ph = st.phase, hs;
    if (ph === 'write') hs = [['SPACE', 'show the question'], ['H', st.hint ? 'hide the hint' : 'first word'], ['N', 'other answer'], ['Esc', 'home']];
    else hs = [['SPACE', 'next answer'], ['P', 'other student'], ['Esc', 'home']];
    kit.hints(sh.root, hs.concat(sc), keyAction);
    kit.go(box, hs[0][1], function () { keyAction('SPACE'); });
  }

  /* ---------- flow ---------- */
  function startWrite() {
    st.phase = 'write'; render();
    var sec = Math.max(0, Math.min(300, +S().writeSec || 0));
    if (sec) bar.start(box, sec, function () { if (st && st.phase === 'write') reveal(); });
  }
  function reveal() { bar.stop(); st.phase = 'reveal'; st.who = kit.student(); WU.sound.ding(); render(); }
  function step() { if (st.phase === 'write') reveal(); else next(); }
  function next() { bar.stop(); st.demo = false; newItem(); WU.sound.pop(); startWrite(); }
  function keyAction(k) {
    if (k === 'SPACE') { st.moved = true; step(); }
    else if (k === 'H') { if (st.phase === 'write') { st.hint = !st.hint; WU.sound.clack(); render(); } }
    else if (k === 'N') { st.moved = true; next(); }
    else if (k === 'P') { if (st.phase === 'reveal') { st.who = kit.student(st.who ? [st.who] : []); WU.sound.clack(); render(); } }
    else if (k === 'S') sh.toggleScores();
    else if (k === 'Esc') WU.go('home');
  }
  function refresh() {
    if (!st) return;
    if (!st.moved) st.demo = !!S().demoShow;
    if (!ok(item())) { bar.stop(); newItem(); startWrite(); return; }
    render();
  }

  WU.views.qmaker = {
    title: 'Question Maker',
    teacher: function () {
      if (!st) return null;
      var it = item(), sec = [], info = [];
      if (ok(it)) {
        sec.push({ label: 'The question', text: qs(it)[0], huge: true });
        if (qs(it).length > 1) sec.push({ label: 'Also right', html: qs(it).slice(1).map(WU.esc).join('<br>') });
        info.push({ label: 'The answer', text: plain(it.ans) });
        if (it.focus) info.push({ label: 'Grammar', text: it.focus });
      }
      if (st.who && st.phase === 'reveal') info.push({ label: 'Reads theirs', text: st.who });
      return { secret: sec, info: info };
    },
    help: function () { return [['Space', 'stop writing: show the question / next answer'], ['H', 'show / hide the first word of the question'], ['N', 'other answer'], ['P', 'other student'], ['1 - 4', 'team point'], ['S', 'show / hide scores']]; },
    mount: function (el) {
      sh = gram.shell(el, 'qmg', 'Question Maker', 'qmaker-sb'); box = sh.box;
      st = { phase: 'write', id: null, hint: false, demo: !!S().demoShow, who: null, moved: false };
      newItem(); startWrite();
      if (document.fonts && document.fonts.ready) document.fonts.ready.then(function () { if (st) render(); });
      offContent = WU.on('content', refresh);
    },
    unmount: function () { bar.stop(); if (offContent) offContent(); if (sh) sh.destroy(); sh = box = st = null; },
    onKey: function (e) {
      if (sh.sb && sh.sb.onKey(e)) return true;
      if (e.code === 'Space') { e.preventDefault(); keyAction('SPACE'); return true; }
      var map = { h: 'H', n: 'N', p: 'P', s: 'S' }, k = map[e.key.toLowerCase()];
      if (k) { keyAction(k); return true; }
    }
  };
})();
