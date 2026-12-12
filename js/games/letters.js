/* Warm Up: LETTER RACE (writing + vocabulary). Topics from the taught units (Colours, Family, Animals, Film words...)
   and one letter. Teams write a word for each topic that starts with the letter before the time bar runs out.
   Then the topics are checked one by one: the board shows the unit words that fit (any other good word counts too).
   1 point for a good word, 2 if no other team has it (Beginner: 1 point).
   Keys: Space spin the letter / pens down / check the next topic / new round, L other letter, N other topics,
   A show every answer, P pick a student, S scores, 1 - 4 team point. Tap a topic to check it.
   Content: content/letters.js through the edit layer (Edit mode, E). */
(function () {
  'use strict';
  var WU = window.WU, kit = WU.kit, gram = WU.gram;
  var COLORS = ['#ff4fc3', '#3d6bff', '#33c24d', '#ff9a1f', '#9b5de5', '#00e5c7'];

  var scr = kit.screen({
    game: 'letters', title: 'Letter Race', content: function () { return WU.content.lettersScreen; },
    fields: [
      { type: 'head', label: 'Card' },
      { k: 'tag', label: 'Tag at the top (empty = hide)', type: 'text', max: 30 },
      { k: 'unitShow', label: 'Unit tags on the topics', type: 'bool' },
      { k: 'ready', label: 'Line before the letter ({n} = number of topics)', type: 'text', max: 60 },
      { k: 'letterLabel', label: 'Label above the letter', type: 'text', max: 20 },
      { k: 'task', label: 'Task while teams write', type: 'text', max: 70 },
      { k: 'cats', label: 'Topics per round (3-6)', type: 'num', min: 3, max: 6 },
      { k: 'writeSec', label: 'Writing time (seconds, 0 = no bar)', type: 'num', min: 0, max: 400 },
      { k: 'stop', label: 'Banner when the time is up', type: 'text', max: 24 },
      { type: 'head', label: 'Check' },
      { k: 'check', label: 'Line while checking', type: 'text', max: 90 },
      { k: 'none', label: 'Topic with no unit word for the letter', type: 'text', max: 60 }
    ].concat(kit.demoFields)
  });
  WU.registerList('letters', 'cats', {
    gameTitle: 'Letter Race', label: 'Topics',
    defaults: function (l) { return WU.content.letters[l].cats; },
    norm: function (r) { return { unit: r.unit || '', cat: r.cat || '', words: r.words || '' }; },
    fields: function () {
      return [{ k: 'unit', label: 'Unit (tag)', type: 'text', max: 50 },
        { k: 'cat', label: 'Topic', type: 'text', max: 40 },
        { k: 'words', label: 'Words that fit (comma between)', type: 'area', max: 600 }];
    },
    blank: function () { return { unit: '', cat: 'Colours', words: 'black, blue, brown, green, red, white, yellow' }; }
  });

  // The word without a / an / the in front ("a cold" counts for C).
  function bare(w) { return String(w || '').trim().replace(/^(a|an|the)\s+/i, ''); }
  function wordsOf(c) { return String(c && c.words || '').split(',').map(function (w) { return w.trim(); }).filter(Boolean); }
  function fits(w, letter) { return bare(w).charAt(0).toLowerCase() === letter; }
  function ok(c) { return !!(c && c.cat && wordsOf(c).length); }
  // The letter that fits the most topics (random among the best ones; not the last letter).
  function chooseLetter(cats, not) {
    var count = {}, best = 0;
    'abcdefghijklmnopqrstuvwyz'.split('').forEach(function (l) {
      count[l] = cats.filter(function (c) { return wordsOf(c).some(function (w) { return fits(w, l); }); }).length;
      best = Math.max(best, count[l]);
    });
    var need = best >= 4 ? best - 1 : best, pool = Object.keys(count).filter(function (l) { return count[l] >= need && count[l] > 0 && l !== not; });
    if (!pool.length) pool = Object.keys(count).filter(function (l) { return count[l] === best; });
    return WU.pick(pool);
  }
  function examples(c, letter) { return wordsOf(c).filter(function (w) { return fits(w, letter); }); }
  function nCats(S) { return Math.max(3, Math.min(6, Math.round(+S.cats || 5))); }
  WU.engines = WU.engines || {};
  WU.engines.letters = { ok: ok, wordsOf: wordsOf, fits: fits, bare: bare, chooseLetter: chooseLetter, examples: examples, nCats: nCats };

  var sh, box, st, offContent = null, deck = kit.deck(), bar = gram.bar(), spinT = null;
  function S() { return scr.get(); }
  function pool() { return WU.list('letters', 'cats', WU.state.level).filter(ok); }
  function cats() {
    var all = WU.list('letters', 'cats', WU.state.level);
    return st.ids.map(function (id) { return all.filter(function (c) { return c.id === id; })[0]; }).filter(ok);
  }
  function newRound() {
    stopSpin(); bar.stop();
    st.ids = kit.drawN(deck, pool(), nCats(S())).map(function (c) { return c.id; });
    st.letter = ''; st.phase = 'ready'; st.r = 0; st.who = null;
  }
  function stopSpin() { if (spinT) clearInterval(spinT); spinT = null; }

  function render() {
    var s = S(), cs = cats(), ph = st.phase, h = '', L = st.letter;
    var demo = st.demo && s.demo;
    h += '<div class="ghead">' + kit.chip(s.tag, scr.ea('tag'), '#ff9a1f') + (demo ? '<div class="demo"' + scr.ea('demo') + '>' + WU.esc(s.demo) + '</div>' : '') + '</div>';
    if (ph === 'write') h += bar.html();
    if (!cs.length) { h += '<div class="lrempty" data-ctrl>No topics for this level yet. Press E to add some.</div>'; box.querySelector('.layer').innerHTML = h; renderHints(); return; }
    h += '<div class="lrletter' + (ph === 'spin' ? ' spin' : '') + (ph === 'ready' ? ' wait' : '') + '"><div class="lrll"' + scr.ea('letterLabel') + '>' + WU.esc(s.letterLabel) + '</div>' +
      '<div class="lrbig" data-auto>' + (L ? WU.esc(L.toUpperCase()) : '?') + '</div></div>';
    h += '<div class="lrcats">';
    cs.forEach(function (c, i) {
      var open = (ph === 'check' || ph === 'done') && i < st.r, ex = open ? examples(c, L) : [];
      h += '<div class="lrrow' + (open ? ' open' : '') + ((ph === 'check') && i === st.r ? ' next' : '') + '" data-i="' + i + '" style="--c:' + COLORS[i % COLORS.length] + '">' +
        '<span class="lrnum" data-auto>' + (i + 1) + '</span><div class="lrcat"><span class="lrcn"' + WU.editAttr('letters', 'cats', c.id, 'cat') + '>' + WU.esc(c.cat) + '</span>' +
        (s.unitShow && c.unit ? '<span class="lrunit"' + WU.editAttr('letters', 'cats', c.id, 'unit') + '>' + WU.esc(c.unit) + '</span>' : '') + '</div>' +
        '<div class="lrex">' + (open ? (ex.length ? '<span class="lrexw"' + WU.editAttr('letters', 'cats', c.id, 'words') + '>' + ex.slice(0, 6).map(function (w) {
          var b = bare(w), pre = w.slice(0, w.length - b.length);
          return '<span class="lrw">' + WU.esc(pre) + '<b>' + WU.esc(b.charAt(0)) + '</b>' + WU.esc(b.slice(1)) + '</span>';
        }).join('') + '</span>' : '<span class="lrnone"' + scr.ea('none') + '>' + WU.esc(s.none) + '</span>') : '') + '</div></div>';
    });
    h += '</div><div class="lrbottom">';
    if (ph === 'ready' || ph === 'spin') h += '<div class="lrline"' + scr.ea('ready') + '>' + WU.esc(kit.fill(s.ready, { n: cs.length })) + '</div>';
    else if (ph === 'write') h += '<div class="lrline"' + scr.ea('task') + '>' + WU.esc(s.task) + '</div>';
    else if (ph === 'stop') h += '<div class="lrstop"' + scr.ea('stop') + '>' + WU.esc(s.stop) + '</div>';
    else h += '<div class="lrline small"' + scr.ea('check') + '>' + WU.esc(s.check) + '</div>' + (st.who ? '<div class="lrwho" data-auto>' + WU.esc(st.who) + '</div>' : '');
    h += '</div>';
    box.querySelector('.layer').innerHTML = h;
    box.querySelectorAll('.lrcn').forEach(function (el) { kit.fit(el, 50, 26); });
    box.querySelectorAll('.lrexw, .lrnone').forEach(function (el) { kit.fit(el, 40, 20); });
    kit.fit(box.querySelector('.lrline'), 46, 24);
    if (ph === 'write') bar.redraw(box);
    kit.tap(box.querySelectorAll('.lrrow'), function (el) { tapRow(+el.getAttribute('data-i')); });
    kit.tap(box.querySelectorAll('.lrletter, .lrbottom'), function () { keyAction('SPACE'); });
    renderHints();
  }
  function hintList() {
    var ph = st.phase;
    if (ph === 'ready') return [['SPACE', 'spin the letter'], ['N', 'other topics'], ['Esc', 'home']];
    if (ph === 'spin') return [['SPACE', 'stop'], ['Esc', 'home']];
    if (ph === 'write') return [['SPACE', 'pens down'], ['L', 'other letter'], ['Esc', 'home']];
    if (ph === 'stop') return [['SPACE', 'check topic 1'], ['A', 'all answers'], ['Esc', 'home']];
    if (ph === 'check') return [['SPACE', 'check topic ' + (st.r + 1)], ['A', 'all answers'], ['P', 'pick a student'], ['Esc', 'home']];
    return [['SPACE', 'new round'], ['P', 'pick a student'], ['L', 'same topics, new letter'], ['Esc', 'home']];
  }
  function renderHints() {
    var hs = hintList().concat(WU.state.teams ? [['S', 'scores']] : []);
    kit.hints(sh.root, hs, keyAction);
    kit.go(box, hs[0][1], function () { keyAction('SPACE'); });
  }

  /* ---------- flow ---------- */
  function spin() {
    var cs = cats(); if (!cs.length) return;
    var target = chooseLetter(cs, st.letter), n = 0, ABC = 'abcdefghijklmnoprstuvwy';
    st.phase = 'spin'; st.target = target; render();
    stopSpin();
    if (document.body.classList.contains('calm')) { land(); return; }
    spinT = setInterval(function () {
      if (!st) { stopSpin(); return; }
      n++; st.letter = ABC.charAt(Math.floor(Math.random() * ABC.length));
      var el = box.querySelector('.lrbig'); if (el) el.textContent = st.letter.toUpperCase();
      WU.sound.tick();
      if (n >= 14) land();
    }, 90);
  }
  function land() {
    stopSpin(); if (!st) return;
    st.letter = st.target; st.phase = 'write'; WU.sound.slam(); render();
    var sec = Math.max(0, Math.min(400, +S().writeSec || 0));
    if (sec) bar.start(box, sec, function () { if (st && st.phase === 'write') { st.phase = 'stop'; render(); } });
  }
  function tapRow(i) {
    if (st.phase === 'stop' || st.phase === 'check') { st.phase = 'check'; st.r = Math.max(st.r, i + 1); afterCheck(); }
    else keyAction('SPACE');
  }
  function afterCheck() { if (st.r >= cats().length) st.phase = 'done'; WU.sound.ding(); render(); }
  function step() {
    var ph = st.phase;
    if (ph === 'ready') { st.demo = st.demo && !st.moved; spin(); return; }
    if (ph === 'spin') { land(); return; }
    if (ph === 'write') { bar.stop(); st.phase = 'stop'; WU.sound.buzzer(); render(); return; }
    if (ph === 'stop' || ph === 'check') { st.phase = 'check'; st.r++; afterCheck(); return; }
    st.demo = false; newRound(); WU.sound.pop(); render();
  }
  function keyAction(k) {
    if (k === 'SPACE') { step(); st.moved = true; }
    else if (k === 'N') { st.moved = true; st.demo = false; newRound(); WU.sound.pop(); render(); }
    else if (k === 'L') { if (st.phase !== 'spin') { bar.stop(); st.r = 0; st.who = null; spin(); } }
    else if (k === 'A') { if (st.phase === 'stop' || st.phase === 'check' || st.phase === 'write') { bar.stop(); st.r = cats().length; st.phase = 'done'; WU.sound.ding(); render(); } }
    else if (k === 'P') { if (st.phase === 'check' || st.phase === 'done' || st.phase === 'stop') { st.who = kit.student(st.who ? [st.who] : []); WU.sound.clack(); render(); } }
    else if (k === 'S') sh.toggleScores();
    else if (k === 'Esc') WU.go('home');
  }
  function refresh() {
    if (!st) return;
    if (!st.moved) st.demo = !!S().demoShow;
    if (!cats().length) { newRound(); }
    if (st.phase !== 'spin') render();
  }

  WU.views.letters = {
    title: 'Letter Race',
    teacher: function () {
      if (!st) return null;
      var cs = cats(), sec = [], info = [], L = st.phase === 'spin' ? st.target : st.letter;
      if (L) {
        sec.push({ label: 'Letter', text: L.toUpperCase(), big: true });
        cs.forEach(function (c, i) { var ex = examples(c, L); sec.push({ label: (i + 1) + ' ' + c.cat, text: ex.length ? ex.join(', ') : '-' }); });
      } else info.push({ label: 'Topics', text: cs.map(function (c, i) { return (i + 1) + ' ' + c.cat; }).join(' · ') });
      if (st.who) info.push({ label: 'Reads their words', text: st.who });
      return { secret: sec, info: info };
    },
    help: function () {
      return [['Space', 'spin the letter / pens down / check the next topic / new round'], ['Tap a topic', 'check it'], ['L', 'other letter (same topics)'],
        ['N', 'other topics'], ['A', 'show every answer'], ['P', 'pick a student to read their words'], ['1 - 4', 'team point'], ['S', 'show / hide scores']];
    },
    mount: function (el) {
      sh = gram.shell(el, 'lrg', 'Letter Race', 'letters-sb'); box = sh.box;
      st = { phase: 'ready', ids: [], letter: '', r: 0, demo: !!S().demoShow, who: null, moved: false };
      newRound(); render();
      if (document.fonts && document.fonts.ready) document.fonts.ready.then(function () { if (st && st.phase !== 'spin') render(); });
      offContent = WU.on('content', refresh);
    },
    unmount: function () { stopSpin(); bar.stop(); if (offContent) offContent(); if (sh) sh.destroy(); sh = box = st = null; },
    onKey: function (e) {
      if (sh.sb && sh.sb.onKey(e)) return true;
      if (e.code === 'Space') { e.preventDefault(); keyAction('SPACE'); return true; }
      var map = { n: 'N', l: 'L', a: 'A', p: 'P', s: 'S' }, k = map[e.key.toLowerCase()];
      if (k) { keyAction(k); return true; }
    }
  };
})();
