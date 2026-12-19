/* Warm Up: CLUE BINGO (reading + writing). Twelve words from the taught units are on the board. Everyone draws a grid on
   paper and writes some of the words in it (6 at Beginner, 9 from Elementary) while the time bar runs. Then the clues come
   one by one: everyone reads the clue, finds the word and crosses it out if it is in their grid. Space shows the word
   (it is stamped on the board). A full line (Beginner: the whole grid) = BINGO! B: the student reads their words and the
   board shows every word called so far, to check.
   Keys: Space start / show the word / next clue, B bingo check, tap a word = it is the answer (stamp it),
   N new game, P pick a student, S scores, 1 - 4 team point.
   Content: content/bingo.js through the edit layer (Edit mode, E). */
(function () {
  'use strict';
  var WU = window.WU, kit = WU.kit, gram = WU.gram;
  var N = 12;

  var scr = kit.screen({
    game: 'bingo', title: 'Clue Bingo', content: function () { return WU.content.bingoScreen; },
    fields: [
      { type: 'head', label: 'Card' },
      { k: 'tag', label: 'Tag at the top (empty = hide)', type: 'text', max: 30 },
      { k: 'unitShow', label: 'Unit tag', type: 'bool' },
      { k: 'pics', label: 'Picture with the clue', type: 'bool', on: 'On', off: 'Off' },
      { type: 'head', label: 'Write the grid' },
      { k: 'grid', label: 'Words in each grid (4-12)', type: 'num', min: 4, max: 12 },
      { k: 'write', label: 'Task line ({n} = words in the grid)', type: 'text', max: 100 },
      { k: 'writeSec', label: 'Seconds to write the grid (0 = no time bar)', type: 'num', min: 0, max: 300 },
      { type: 'head', label: 'Clues' },
      { k: 'clueLabel', label: 'Label before the clue', type: 'text', max: 16 },
      { k: 'find', label: 'Line under the clue', type: 'text', max: 70 },
      { k: 'rule', label: 'Rule line (how to win)', type: 'text', max: 60 },
      { k: 'calledLabel', label: 'Label of the called counter', type: 'text', max: 12 },
      { k: 'bingo', label: 'Line on the bingo check', type: 'text', max: 60 },
      { k: 'done', label: 'Line when every clue is out', type: 'text', max: 60 }
    ].concat(kit.demoFields)
  });
  WU.registerList('bingo', 'items', {
    gameTitle: 'Clue Bingo', label: 'Words and clues',
    defaults: function (l) { return WU.content.bingo[l].items; },
    norm: function (r) { return { unit: r.unit || '', word: r.word || '', clue: r.clue || '', pic: r.pic || '' }; },
    fields: function () {
      return [{ k: 'unit', label: 'Unit (tag)', type: 'text', max: 50 },
        { k: 'word', label: 'The word', type: 'text', max: 24 },
        { k: 'clue', label: 'Clue (___ = the word)', type: 'text', max: 90 },
        { k: 'pic', label: 'Picture with the clue (Beginner and Elementary)', type: 'pic' }];
    },
    blank: function () { return { unit: '', word: 'pencil', clue: 'You write with it.', pic: 'pencil' }; }
  });

  function ok(it) { return !!(it && String(it.word || '').trim() && String(it.clue || '').trim()); }
  function gridN(S) { return Math.max(4, Math.min(12, Math.round(+S.grid || 9))); }
  WU.engines = WU.engines || {};
  WU.engines.bingo = { ok: ok, gridN: gridN, N: N };

  var sh, box, st, offContent = null, deck = kit.deck(), bar = gram.bar();
  function S() { return scr.get(); }
  function pool() { return WU.list('bingo', 'items', WU.state.level).filter(ok); }
  function byId(id) { return WU.list('bingo', 'items', WU.state.level).filter(function (x) { return x.id === id; })[0] || null; }
  function newGame() {
    bar.stop();
    var list = pool(), got = kit.drawN(deck, list, Math.min(N, list.length));
    st.ids = got.map(function (x) { return x.id; });
    // The bank is in A to Z order (easier to find a word); the clues come in a random order.
    st.bank = st.ids.slice().sort(function (a, b) { return String(byId(a).word).toLowerCase() < String(byId(b).word).toLowerCase() ? -1 : 1; });
    st.order = WU.shuffle(st.ids.slice()); st.k = -1; st.called = []; st.phase = 'ready'; st.who = null; st.check = false;
  }
  function cur() { return st.k >= 0 ? byId(st.order[st.k]) : null; }
  function units() {
    var u = []; st.ids.forEach(function (id) { var it = byId(id); if (it && it.unit && u.indexOf(it.unit) < 0) u.push(it.unit); });
    return u;
  }

  function clueHtml(it) {
    var t = WU.esc(it.clue).replace(/_{3,}/g, '<span class="bgblank" data-ctrl></span>');
    return '<div class="bgclue"' + WU.editAttr('bingo', 'items', it.id, 'clue') + '>' + t + '</div>';
  }
  function render() {
    var s = S(), ph = st.phase, h = '', it = cur();
    var demo = st.demo && s.demo, us = units();
    h += '<div class="ghead">' + kit.chip(s.tag, scr.ea('tag'), '#00b3a4') +
      (s.unitShow && us.length && !demo ? '<div class="gpill alt bgunit" data-auto>' + WU.esc(us.join(' + ')) + '</div>' : '') +
      (demo ? '<div class="demo"' + scr.ea('demo') + '>' + WU.esc(s.demo) + '</div>' : '') + '</div>';
    if (ph === 'write' && +s.writeSec) h += bar.html();
    if (!st.ids.length) { h += '<div class="bgempty" data-ctrl>No words for this level yet. Press E to add some.</div>'; box.querySelector('.layer').innerHTML = h; renderHints(); return; }
    // The word bank: every word of the game; called words get a stamp.
    h += '<div class="bgbank' + (st.check ? ' check' : '') + '">';
    st.bank.forEach(function (id) {
      var w = byId(id), n = st.called.indexOf(id);
      h += '<div class="bgword' + (n >= 0 ? ' called' : '') + (it && id === it.id && ph === 'answer' ? ' now' : '') + (st.check && n < 0 ? ' dim' : '') + '" data-id="' + id + '">' +
        '<span class="bgw"' + WU.editAttr('bingo', 'items', id, 'word') + '>' + WU.esc(w.word) + '</span>' +
        (n >= 0 ? '<span class="bgn" data-auto>' + (n + 1) + '</span>' : '') + '</div>';
    });
    h += '</div><div class="bgmain">';
    if (ph === 'ready' || ph === 'write') {
      h += '<div class="bgtask"' + scr.ea('write') + '>' + WU.esc(kit.fill(s.write, { n: gridN(s) })) + '</div>';
      h += '<div class="bggrid" data-ctrl style="--c:' + (gridN(s) <= 6 ? 3 : gridN(s) <= 9 ? 3 : 4) + '">' + new Array(gridN(s) + 1).join('<i></i>') + '</div>';
      h += '<div class="bgrule"' + scr.ea('rule') + '>' + WU.esc(s.rule) + '</div>';
    } else if (it && (ph === 'clue' || ph === 'answer')) {
      var pic = s.pics && it.pic && (WU.PICS[it.pic] || String(it.pic).indexOf('u:') === 0);
      h += '<div class="bgcard"><div class="bgnum"><span' + scr.ea('clueLabel') + '>' + WU.esc(s.clueLabel) + '</span> <b data-auto>' + (st.k + 1) + ' / ' + st.order.length + '</b></div>' +
        '<div class="bgbody">' + (pic ? '<div class="bgpic"' + WU.editAttr('bingo', 'items', it.id, 'pic') + '>' + WU.pic(it.pic) + '</div>' : '') + clueHtml(it) + '</div>';
      if (ph === 'answer') h += '<div class="bgans"' + WU.editAttr('bingo', 'items', it.id, 'word') + '>' + WU.esc(it.word) + '</div>';
      else h += '<div class="bgfind"' + scr.ea('find') + '>' + WU.esc(s.find) + '</div>';
      h += '</div>';
      h += '<div class="bgrule"' + scr.ea('rule') + '>' + WU.esc(s.rule) + '</div>';
    } else if (ph === 'done') {
      h += '<div class="bgbig"' + scr.ea('done') + '>' + WU.esc(s.done) + '</div>';
    }
    if (st.check) h += '<div class="bgcheck"' + scr.ea('bingo') + '>' + WU.esc(s.bingo) + '</div>';
    if (st.who) h += '<div class="bgwho" data-auto>' + WU.esc(st.who) + '</div>';
    h += '<div class="bgcount"><span' + scr.ea('calledLabel') + '>' + WU.esc(s.calledLabel) + '</span> <b data-auto>' + st.called.length + ' / ' + st.order.length + '</b></div>';
    h += '</div>';
    box.querySelector('.layer').innerHTML = h;
    box.querySelectorAll('.bgw').forEach(function (el) { kit.fit(el, 40, 18); });
    ['.bgclue', '.bgtask', '.bgrule', '.bgfind', '.bgbig', '.bgcheck'].forEach(function (q) { var el = box.querySelector(q); if (el) kit.fit(el, q === '.bgclue' ? 60 : q === '.bgbig' ? 64 : 40, 20); });
    kit.fit(box.querySelector('.bgans'), 76, 30);
    kit.fit(box.querySelector('.bgunit'), 30, 16);
    if (ph === 'write') bar.redraw(box);
    kit.tap(box.querySelectorAll('.bgword'), function (el) { tapWord(el.getAttribute('data-id')); });
    renderHints();
  }
  function hintList() {
    var ph = st.phase;
    if (ph === 'ready') return [['SPACE', 'start writing'], ['N', 'new game'], ['Esc', 'home']];
    if (ph === 'write') return [['SPACE', 'first clue'], ['N', 'new game'], ['Esc', 'home']];
    if (ph === 'clue') return [['SPACE', 'show the word'], ['B', 'bingo check'], ['P', 'pick a student'], ['N', 'new game'], ['Esc', 'home']];
    if (ph === 'answer') return [['SPACE', 'next clue'], ['B', 'bingo check'], ['P', 'pick a student'], ['N', 'new game'], ['Esc', 'home']];
    return [['SPACE', 'new game'], ['B', 'bingo check'], ['P', 'pick a student'], ['Esc', 'home']];
  }
  function renderHints() {
    var hs = hintList().concat(WU.state.teams ? [['S', 'scores']] : []);
    kit.hints(sh.root, hs, keyAction);
    kit.go(box, st.check ? 'back to the clues' : hs[0][1], function () { keyAction('SPACE'); });
  }

  /* ---------- flow ---------- */
  function write() {
    st.phase = 'write'; st.moved = true; WU.sound.slam(); render();
    if (+S().writeSec) bar.start(box, +S().writeSec, function () { if (st && st.phase === 'write') WU.sound.ding(); });
  }
  function nextClue() {
    bar.stop(); st.check = false;
    if (st.k + 1 >= st.order.length) { st.phase = 'done'; WU.sound.ding(); render(); return; }
    st.k++; st.phase = 'clue'; WU.sound.pop(); render();
  }
  function answer() { var it = cur(); if (it && st.called.indexOf(it.id) < 0) st.called.push(it.id); st.phase = 'answer'; WU.sound.ding(); render(); }
  function tapWord(id) {
    // A student taps the word they think it is: right = stamp it; wrong = a buzz.
    var it = cur();
    if (st.phase !== 'clue' || !it) { if (st.phase === 'ready' || st.phase === 'write') keyAction('SPACE'); return; }
    if (id === it.id) answer();
    else { WU.sound.beep(260); var el = box.querySelector('.bgword[data-id="' + id + '"]'); if (el && !WU.isCalm()) { el.classList.remove('shake'); void el.offsetWidth; el.classList.add('shake'); } }
  }
  function step() {
    if (st.check) { st.check = false; WU.sound.clack(); render(); return; }
    var ph = st.phase;
    if (ph === 'ready') { write(); return; }
    if (ph === 'write') { nextClue(); return; }
    if (ph === 'clue') { answer(); return; }
    if (ph === 'answer') { nextClue(); return; }
    st.demo = false; newGame(); WU.sound.pop(); render();
  }
  function keyAction(k) {
    if (k === 'SPACE') step();
    else if (k === 'B') { if (st.phase === 'clue' || st.phase === 'answer' || st.phase === 'done') { st.check = !st.check; if (st.check) WU.sound.slam(); render(); } }
    else if (k === 'N') { st.moved = true; st.demo = false; newGame(); WU.sound.pop(); render(); }
    else if (k === 'P') { st.who = kit.student(st.who ? [st.who] : []); WU.sound.clack(); render(); }
    else if (k === 'S') sh.toggleScores();
    else if (k === 'Esc') WU.go('home');
  }
  function refresh() {
    if (!st) return;
    if (!st.moved) st.demo = !!S().demoShow;
    if (st.ids.some(function (id) { return !ok(byId(id)); }) || (!st.ids.length && pool().length)) newGame();
    render();
  }

  WU.views.bingo = {
    title: 'Clue Bingo',
    teacher: function () {
      if (!st) return null;
      var it = cur(), sec = [], info = [];
      if (it && st.phase === 'clue') sec.push({ label: 'The word', text: it.word, huge: true });
      var next = st.k + 1 < st.order.length ? byId(st.order[st.k + 1]) : null;
      if (next) sec.push({ label: 'Next clue', text: next.word + ': ' + next.clue });
      info.push({ label: 'Called', text: st.called.map(function (id) { return byId(id).word; }).join(', ') || '—' });
      if (st.who) info.push({ label: 'Picked', text: st.who });
      return { secret: sec, info: info };
    },
    help: function () {
      return [['Space', 'start writing / show the word / next clue'], ['Tap a word', 'a student taps the answer: right = stamped'],
        ['B', 'bingo check: the called words light up'], ['N', 'new game'], ['P', 'pick a student'], ['1 - 4', 'team point'], ['S', 'show / hide scores']];
    },
    mount: function (el) {
      sh = gram.shell(el, 'bgg', 'Clue Bingo', 'bingo-sb'); box = sh.box;
      st = { phase: 'ready', ids: [], bank: [], order: [], k: -1, called: [], demo: !!S().demoShow, who: null, moved: false, check: false };
      newGame(); render();
      if (document.fonts && document.fonts.ready) document.fonts.ready.then(function () { if (st) render(); });
      offContent = WU.on('content', refresh);
    },
    unmount: function () { bar.stop(); if (offContent) offContent(); if (sh) sh.destroy(); sh = box = st = null; },
    onKey: function (e) {
      if (sh.sb && sh.sb.onKey(e)) return true;
      if (e.code === 'Space') { e.preventDefault(); keyAction('SPACE'); return true; }
      var map = { b: 'B', n: 'N', p: 'P', s: 'S' }, k = map[e.key.toLowerCase()];
      if (k) { keyAction(k); return true; }
    }
  };
})();
