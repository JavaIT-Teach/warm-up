/* Warm Up: MELTING SNOWMAN (writing + vocabulary). A word from the taught units hides behind empty letter tiles, with a
   clue (and a picture at Beginner and Elementary). The class guesses letters: tap the keyboard on the board, or type them.
   A right letter fills every tile it is in; a wrong letter melts the snowman a bit (hat, arms, scarf, nose... then he
   melts away). Find the word before he is a puddle! Then everyone writes the word and checks the spelling.
   Keys: A - Z guess a letter, Space show the word / next word, Enter hint (one letter, melts a bit),
   Shift + N other word, Shift + P pick a student, Shift + E Edit mode (E alone is a letter here), 1 - 4 team point.
   Content: content/snowman.js through the edit layer (Edit mode). */
(function () {
  'use strict';
  var WU = window.WU, kit = WU.kit, gram = WU.gram;
  var ABC = 'abcdefghijklmnopqrstuvwxyz'.split('');
  var PARTS = ['hat', 'arms', 'scarf', 'nose', 'head', 'mid', 'body'];

  var scr = kit.screen({
    game: 'snowman', title: 'Melting Snowman', content: function () { return WU.content.snowmanScreen; },
    fields: [
      { type: 'head', label: 'Card' },
      { k: 'tag', label: 'Tag at the top (empty = hide)', type: 'text', max: 30 },
      { k: 'unitShow', label: 'Unit tag', type: 'bool' },
      { k: 'pics', label: 'Picture with the clue', type: 'bool', on: 'On', off: 'Off' },
      { k: 'task', label: 'Task line', type: 'text', max: 60 },
      { k: 'clueLabel', label: 'Label before the clue', type: 'text', max: 16 },
      { type: 'head', label: 'Rules' },
      { k: 'melts', label: 'Wrong letters until he melts (3-10)', type: 'num', min: 3, max: 10 },
      { k: 'freeFirst', label: 'First letter given', type: 'bool', on: 'On', off: 'Off' },
      { k: 'meltLabel', label: 'Label next to the wrong letters', type: 'text', max: 16 },
      { type: 'head', label: 'End of a word' },
      { k: 'win', label: 'Stamp when the word is found', type: 'text', max: 20 },
      { k: 'lose', label: 'Stamp when he melts', type: 'text', max: 20 },
      { k: 'after', label: 'Task after the word', type: 'text', max: 70 }
    ].concat(kit.demoFields)
  });
  WU.registerList('snowman', 'words', {
    gameTitle: 'Melting Snowman', label: 'Words',
    defaults: function (l) { return WU.content.snowman[l].words; },
    norm: function (r) { return { unit: r.unit || '', word: r.word || '', clue: r.clue || '', pic: r.pic || '' }; },
    fields: function () {
      return [{ k: 'unit', label: 'Unit (tag)', type: 'text', max: 50 },
        { k: 'word', label: 'The word (letters and spaces)', type: 'text', max: 24 },
        { k: 'clue', label: 'Clue', type: 'text', max: 90 },
        { k: 'pic', label: 'Picture (Beginner and Elementary)', type: 'pic' }];
    },
    blank: function () { return { unit: '', word: 'teacher', clue: "In the classroom. He or she isn't a student.", pic: 'teacher' }; }
  });

  function letters(w) { return String(w || '').toLowerCase().replace(/[^a-z]/g, '').split(''); }
  function ok(it) { var n = letters(it && it.word).length; return n >= 2 && n <= 24; }
  // Every letter of the word guessed?
  function solved(w, got) { return letters(w).every(function (c) { return got.indexOf(c) >= 0; }); }
  function meltsOf(S) { return Math.max(3, Math.min(10, Math.round(+S.melts || 6))); }
  // How many of the 7 snowman parts are gone after `wrong` wrong letters.
  function gone(wrong, max) { return wrong >= max ? PARTS.length : Math.min(PARTS.length - 1, Math.round(wrong * (PARTS.length - 1) / max)); }
  // The snowman (SVG). n = parts gone, f = 0..1 how far he has melted (puddle, sun).
  // prev = parts gone before this step (the new ones fall or melt with an animation).
  function snowmanSvg(n, f, prev) {
    var g = function (p) { var i = PARTS.indexOf(p); return i < n ? ' gone' + (prev != null && i >= prev ? ' now' : '') : ''; };
    return '<svg class="smsvg" viewBox="0 0 400 600" aria-hidden="true">' +
      '<g class="smsun" style="transform:scale(' + (0.7 + f * 0.9).toFixed(2) + ')"><circle cx="340" cy="70" r="42" fill="#ffe600" stroke="#0d0d0d" stroke-width="6"/>' +
      '<path d="M340 6 V18 M340 122 V134 M276 70 H288 M392 70 H404 M295 25 L303 33 M377 107 L385 115 M385 25 L377 33 M303 107 L295 115" stroke="#0d0d0d" stroke-width="6" stroke-linecap="round"/></g>' +
      '<ellipse class="smpuddle" cx="200" cy="568" rx="' + Math.round(70 + f * 120) + '" ry="' + Math.round(12 + f * 14) + '" fill="#8fdcff" stroke="#0d0d0d" stroke-width="5"/>' +
      '<g class="smpart smbody' + g('body') + '"><circle cx="200" cy="470" r="105" fill="#fff" stroke="#0d0d0d" stroke-width="7"/></g>' +
      '<g class="smpart smmid' + g('mid') + '"><circle cx="200" cy="318" r="76" fill="#fff" stroke="#0d0d0d" stroke-width="7"/>' +
      '<circle cx="200" cy="296" r="9" fill="#0d0d0d"/><circle cx="200" cy="330" r="9" fill="#0d0d0d"/><circle cx="200" cy="364" r="9" fill="#0d0d0d"/></g>' +
      '<g class="smpart smarms' + g('arms') + '"><path d="M130 300 L52 246 M78 264 L60 232 M270 300 L348 246 M322 264 L340 232" stroke="#6b3d16" stroke-width="10" stroke-linecap="round"/></g>' +
      '<g class="smpart smhead' + g('head') + '"><circle cx="200" cy="190" r="58" fill="#fff" stroke="#0d0d0d" stroke-width="7"/>' +
      '<circle cx="180" cy="176" r="7" fill="#0d0d0d"/><circle cx="220" cy="176" r="7" fill="#0d0d0d"/>' +
      '<path d="' + (f > 0.5 ? 'M178 222 Q200 208 222 222' : 'M178 214 Q200 232 222 214') + '" fill="none" stroke="#0d0d0d" stroke-width="6" stroke-linecap="round"/></g>' +
      '<g class="smpart smnose' + g('nose') + '"><path d="M198 186 L252 200 L198 206 Z" fill="#ff9a1f" stroke="#0d0d0d" stroke-width="5" stroke-linejoin="round"/></g>' +
      '<g class="smpart smscarf' + g('scarf') + '"><path d="M140 236 Q200 262 260 236 L262 258 Q200 284 138 258 Z" fill="#ff3b3b" stroke="#0d0d0d" stroke-width="6" stroke-linejoin="round"/>' +
      '<path d="M226 256 L238 318 L262 312 L248 252 Z" fill="#ff3b3b" stroke="#0d0d0d" stroke-width="6" stroke-linejoin="round"/></g>' +
      '<g class="smpart smhat' + g('hat') + '"><rect x="138" y="122" width="124" height="18" fill="#0d0d0d"/><rect x="160" y="62" width="80" height="66" fill="#0d0d0d"/>' +
      '<rect x="160" y="104" width="80" height="14" fill="#3d6bff"/></g></svg>';
  }

  WU.engines = WU.engines || {};
  WU.engines.snowman = { ok: ok, letters: letters, solved: solved, meltsOf: meltsOf, gone: gone, svg: snowmanSvg, ABC: ABC, PARTS: PARTS };

  var sh, box, st, offContent = null, deck = kit.deck();
  function S() { return scr.get(); }
  function pool() { return WU.list('snowman', 'words', WU.state.level).filter(ok); }
  function item() { return WU.list('snowman', 'words', WU.state.level).filter(function (w) { return w.id === st.id; })[0] || null; }
  function newWord() {
    var w = deck(pool());
    st.id = w ? w.id : null; st.got = []; st.wrong = []; st.last = null; st.phase = 'play'; st.who = null;
    if (w && S().freeFirst) { var c = letters(w.word)[0]; if (c) st.got.push(c); }
  }

  function tilesHtml(word, got, phase) {
    var chars = String(word).split(''), n = chars.length, size = Math.max(46, Math.min(104, Math.floor(1100 / Math.max(n, 1)) - 10));
    var words = String(word).split(' '), h = '<div class="smtiles" style="--t:' + size + 'px">';
    words.forEach(function (wd) {
      h += '<span class="smword">';
      wd.split('').forEach(function (ch) {
        var lc = ch.toLowerCase();
        if (!/[a-z]/.test(lc)) { h += '<span class="smch">' + WU.esc(ch) + '</span>'; return; }
        var on = got.indexOf(lc) >= 0, cls = on ? ' on' + (lc === st.last ? ' new' : '') : (phase === 'lost' ? ' miss' : phase === 'shown' ? ' show' : '');
        h += '<span class="smtile' + cls + '">' + (on || phase !== 'play' && phase !== 'won' ? WU.esc(ch.toUpperCase()) : '') + '</span>';
      });
      h += '</span>';
    });
    return h + '</div>';
  }

  function render() {
    var s = S(), w = item(), ph = st.phase, max = meltsOf(s), h = '';
    var demo = st.demo && s.demo;
    h += '<div class="ghead">' + kit.chip(s.tag, scr.ea('tag'), '#8fdcff') +
      (w && s.unitShow && w.unit && !demo ? '<div class="gpill alt smunit"' + WU.editAttr('snowman', 'words', w.id, 'unit') + '>' + WU.esc(w.unit) + '</div>' : '') +
      (demo ? '<div class="demo"' + scr.ea('demo') + '>' + WU.esc(s.demo) + '</div>' : '') + '</div>';
    if (!w) { h += '<div class="smempty" data-ctrl>No words for this level yet. Press Shift + E to add some.</div>'; box.querySelector('.layer').innerHTML = h; renderHints(); return; }
    var f = Math.min(1, st.wrong.length / max);
    if (st.shownId !== w.id) { st.shownId = w.id; st.shown = gone(st.wrong.length, max); }
    h += '<div class="smstage' + (ph === 'lost' ? ' melted' : '') + (ph === 'won' ? ' saved' : '') + '">' + snowmanSvg(gone(st.wrong.length, max), f, st.shown) +
      (ph === 'won' ? '<div class="smstamp win"' + scr.ea('win') + '>' + WU.esc(s.win) + '</div>' : '') +
      (ph === 'lost' ? '<div class="smstamp lose"' + scr.ea('lose') + '>' + WU.esc(s.lose) + '</div>' : '') + '</div>';
    h += '<div class="smright">';
    var pic = s.pics && w.pic && WU.PICS[w.pic];
    h += '<div class="smclue">' + (pic ? '<div class="smpic"' + WU.editAttr('snowman', 'words', w.id, 'pic') + '>' + WU.pic(w.pic) + '</div>' : '') +
      '<div class="smcluebox"><span class="smcl"' + scr.ea('clueLabel') + '>' + WU.esc(s.clueLabel) + '</span>' +
      '<div class="smct"' + WU.editAttr('snowman', 'words', w.id, 'clue') + '>' + WU.esc(w.clue) + '</div></div></div>';
    h += '<div class="smwordbox"' + WU.editAttr('snowman', 'words', w.id, 'word') + '>' + tilesHtml(w.word, st.got, ph) + '</div>';
    h += '<div class="smmelt"><span class="smml"' + scr.ea('meltLabel') + '>' + WU.esc(s.meltLabel) + '</span><span class="smmn" data-auto>' + st.wrong.length + ' / ' + max + '</span>' +
      '<span class="smwrong" data-auto>' + st.wrong.map(function (c) { return c.toUpperCase(); }).join(' ') + '</span></div>';
    if (ph === 'play') {
      h += '<div class="smkeys" data-ctrl>' + ABC.map(function (c) {
        var cls = st.got.indexOf(c) >= 0 ? ' right' : st.wrong.indexOf(c) >= 0 ? ' wrong' : '';
        return '<button type="button" class="smkey' + cls + '" data-c="' + c + '">' + c.toUpperCase() + '</button>';
      }).join('') + '</div>';
      h += '<div class="smtask"' + scr.ea('task') + '>' + WU.esc(s.task) + '</div>';
    } else {
      h += '<div class="smafter"><div class="smbig"' + scr.ea('after') + '>' + WU.esc(s.after) + '</div>' +
        (st.who ? '<div class="smwho" data-auto>' + WU.esc(st.who) + '</div>' : '') + '</div>';
    }
    h += '</div>';
    box.querySelector('.layer').innerHTML = h;
    st.shown = gone(st.wrong.length, max);
    kit.fit(box.querySelector('.smct'), 54, 26);
    kit.fit(box.querySelector('.smbig'), 50, 26);
    box.querySelectorAll('.smkey').forEach(function (b) {
      b.addEventListener('click', function (e) { e.stopPropagation(); if (!WU.editing) guess(b.getAttribute('data-c')); });
    });
    renderHints();
  }
  function renderHints() {
    var sc = WU.state.teams ? [['S', 'scores']] : [], hs;
    if (st.phase === 'play') hs = [['SPACE', 'show the word'], ['ENTER', 'hint'], ['⇧N', 'other word'], ['Esc', 'home']];
    else hs = [['SPACE', 'next word'], ['⇧P', 'pick a student'], ['⇧N', 'other word'], ['Esc', 'home']];
    kit.hints(sh.root, hs.concat(sc), keyAction);
    kit.go(box, hs[0][1], function () { keyAction('SPACE'); });
  }

  /* ---------- flow ---------- */
  function guess(c) {
    if (!st || st.phase !== 'play' || !item()) return;
    c = String(c).toLowerCase();
    if (!/^[a-z]$/.test(c) || st.got.indexOf(c) >= 0 || st.wrong.indexOf(c) >= 0) return;
    st.moved = true;
    var w = item();
    st.last = c;
    if (letters(w.word).indexOf(c) >= 0) {
      st.got.push(c);
      if (solved(w.word, st.got)) { st.phase = 'won'; WU.sound.ding(); }
      else WU.sound.pop();
    } else {
      st.wrong.push(c); WU.sound.beep(260);
      if (st.wrong.length >= meltsOf(S())) { st.phase = 'lost'; WU.sound.buzzer(); }
    }
    render();
  }
  function hint() {
    var w = item(); if (!w || st.phase !== 'play') return;
    var left = letters(w.word).filter(function (c, i, a) { return st.got.indexOf(c) < 0 && a.indexOf(c) === i; });
    if (left.length < 2) return;
    st.last = WU.pick(left); st.got.push(st.last); st.moved = true;
    st.wrong.push('·');
    if (st.wrong.length >= meltsOf(S())) { st.phase = 'lost'; WU.sound.buzzer(); } else WU.sound.clack();
    render();
  }
  function step() {
    if (st.phase === 'play') { st.phase = 'shown'; WU.sound.slam(); render(); return; }
    next();
  }
  function next() { st.demo = false; newWord(); WU.sound.pop(); render(); }
  function keyAction(k) {
    if (k === 'SPACE') { st.moved = true; step(); }
    else if (k === 'ENTER') hint();
    else if (k === 'N' || k === '⇧N') { st.moved = true; next(); }
    else if (k === 'P' || k === '⇧P') { if (st.phase !== 'play') { st.who = kit.student(st.who ? [st.who] : []); WU.sound.clack(); render(); } }
    else if (k === 'S') sh.toggleScores();
    else if (k === 'Esc') WU.go('home');
  }
  function refresh() {
    if (!st) return;
    if (!st.moved) st.demo = !!S().demoShow;
    if (!ok(item())) { newWord(); }
    render();
  }

  WU.views.snowman = {
    title: 'Melting Snowman',
    teacher: function () {
      if (!st) return null;
      var w = item(), sec = [], info = [];
      if (w) {
        sec.push({ label: 'The word', text: w.word, huge: true });
        if (w.clue) info.push({ label: 'Clue', text: w.clue });
        info.push({ label: 'Wrong letters', text: st.wrong.length + ' / ' + meltsOf(S()) + (st.wrong.length ? '  ' + st.wrong.join(' ').toUpperCase() : '') });
      }
      return { secret: sec, info: info };
    },
    help: function () {
      return [['A - Z', 'guess a letter (or tap it on the board)'], ['Space', 'show the word / next word'], ['Enter', 'hint: one letter (melts him a bit)'],
        ['Shift + N', 'other word'], ['Shift + P', 'pick a student (after the word)'], ['Shift + E', 'Edit mode (E is a letter here)'], ['1 - 4', 'team point'], ['S', 'show / hide scores (after the word)']];
    },
    mount: function (el) {
      sh = gram.shell(el, 'smg', 'Melting Snowman', 'snowman-sb'); box = sh.box;
      st = { phase: 'play', id: null, got: [], wrong: [], demo: !!S().demoShow, who: null, moved: false };
      newWord(); render();
      if (document.fonts && document.fonts.ready) document.fonts.ready.then(function () { if (st) render(); });
      offContent = WU.on('content', refresh);
    },
    unmount: function () { if (offContent) offContent(); if (sh) sh.destroy(); sh = box = st = null; },
    // While a word is being guessed, letters (without Shift) are guesses, before the E / M / F / V shortcuts.
    grabKey: function (e) {
      if (!st || st.phase !== 'play' || e.shiftKey) return false;
      if (/^[a-zA-Z]$/.test(e.key)) { e.preventDefault(); guess(e.key); return true; }
      return false;
    },
    onKey: function (e) {
      if (sh.sb && sh.sb.onKey(e)) return true;
      if (e.code === 'Space') { e.preventDefault(); keyAction('SPACE'); return true; }
      if (e.key === 'Enter') { e.preventDefault(); keyAction('ENTER'); return true; }
      var map = { n: 'N', p: 'P', s: 'S' }, k = map[e.key.toLowerCase()];
      if (k) { keyAction(k); return true; }
    }
  };
})();
