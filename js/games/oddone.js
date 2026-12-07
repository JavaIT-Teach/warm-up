/* Warm Up: ODD ONE OUT (vocabulary + reading). Four words or phrases from the taught units; one does not belong.
   Teams read and talk while a time bar runs, then 3, 2, 1... everyone shows 1-4 fingers. Space shows the odd one and why;
   then the class tries to find a different odd one out with its own reason.
   Keys: Space stop talking / show the answer / next, N other set, P other student, S scores.
   Content: content/oddone.js through the edit layer (Edit mode, E). */
(function () {
  'use strict';
  var WU = window.WU, kit = WU.kit, gram = WU.gram;
  var COLORS = ['#ff4fc3', '#3d6bff', '#33c24d', '#ff9a1f'];

  var scr = kit.screen({
    game: 'oddone', title: 'Odd One Out', content: function () { return WU.content.oddoneScreen; },
    fields: [
      { type: 'head', label: 'Card' },
      { k: 'tag', label: 'Tag at the top (empty = hide)', type: 'text', max: 30 },
      { k: 'unitShow', label: 'Unit tag', type: 'bool' },
      { k: 'task', label: 'Task while teams talk', type: 'text', max: 60 },
      { k: 'thinkSec', label: 'Talking time (seconds, 0 = no bar)', type: 'num', min: 0, max: 300 },
      { k: 'show', label: 'Countdown line (after the talking time)', type: 'text', max: 60 },
      { type: 'head', label: 'Answer' },
      { k: 'stamp', label: 'Stamp on the odd one', type: 'text', max: 20 },
      { k: 'whyLabel', label: 'Label before the reason', type: 'text', max: 16 },
      { k: 'more', label: 'Follow-up task', type: 'text', max: 70 }
    ].concat(kit.demoFields)
  });
  WU.registerList('oddone', 'sets', {
    gameTitle: 'Odd One Out', label: 'Sets of four',
    defaults: function (l) { return WU.content.oddone[l].sets; },
    norm: function (r) { return { unit: r.unit || '', w1: r.w1 || '', w2: r.w2 || '', w3: r.w3 || '', w4: r.w4 || '', odd: String(r.odd || '1'), why: r.why || '' }; },
    fields: function () {
      return [{ k: 'unit', label: 'Unit (tag)', type: 'text', max: 50 },
        { k: 'w1', label: 'Word 1', type: 'text', max: 40 }, { k: 'w2', label: 'Word 2', type: 'text', max: 40 },
        { k: 'w3', label: 'Word 3', type: 'text', max: 40 }, { k: 'w4', label: 'Word 4', type: 'text', max: 40 },
        { k: 'odd', label: 'The odd one out', type: 'select', options: [['1', 'Word 1'], ['2', 'Word 2'], ['3', 'Word 3'], ['4', 'Word 4']] },
        { k: 'why', label: 'Why (shown with the answer)', type: 'text', max: 120 }];
    },
    blank: function () { return { unit: '', w1: 'apple', w2: 'banana', w3: 'carrot', w4: 'orange', odd: '3', why: 'A carrot is a vegetable. The others are fruit.' }; }
  });

  function ok(s) { return !!(s && s.w1 && s.w2 && s.w3 && s.w4 && +s.odd >= 1 && +s.odd <= 4); }
  WU.engines = WU.engines || {};
  WU.engines.oddone = { ok: ok };

  var sh, box, st, offContent = null, deck = kit.deck(), bar = gram.bar();
  function S() { return scr.get(); }
  function pool() { return WU.list('oddone', 'sets', WU.state.level).filter(ok); }
  function set() { return WU.list('oddone', 'sets', WU.state.level).filter(function (s) { return s.id === st.id; })[0] || null; }
  function newSet() { var s = deck(pool()); st.id = s ? s.id : null; st.phase = 'think'; st.who = null; }

  function render() {
    var s = S(), c = set(), ph = st.phase, h = '';
    h += '<div class="ghead">' + kit.chip(s.tag, scr.ea('tag'), '#c6ff00') +
      (c && s.unitShow && c.unit && !(st.demo && s.demo) ? '<div class="gpill alt oounit"' + WU.editAttr('oddone', 'sets', c.id, 'unit') + '>' + WU.esc(c.unit) + '</div>' : '') +
      (st.demo && s.demo ? '<div class="demo"' + scr.ea('demo') + '>' + WU.esc(s.demo) + '</div>' : '') + '</div>';
    if (ph === 'think') h += bar.html();
    if (!c) { h += '<div class="ooempty" data-ctrl>No sets for this level yet. Press E to add some.</div>'; box.querySelector('.layer').innerHTML = h; renderHints(); return; }
    var odd = +c.odd;
    h += '<div class="oogrid">';
    for (var i = 1; i <= 4; i++) {
      var cls = ph === 'reveal' ? (i === odd ? ' odd' : ' same') : '';
      h += '<div class="oocard' + cls + '" style="--c:' + COLORS[i - 1] + '"><span class="oonum" data-auto>' + i + '</span>' +
        '<span class="ooword"' + WU.editAttr('oddone', 'sets', c.id, 'w' + i) + '>' + WU.esc(c['w' + i]) + '</span>' +
        (ph === 'reveal' && i === odd ? '<span class="oostamp"' + scr.ea('stamp') + '>' + WU.esc(s.stamp) + '</span>' : '') + '</div>';
    }
    h += '</div><div class="oobottom">';
    if (ph === 'think') h += '<div class="oobig"' + scr.ea('task') + '>' + WU.esc(s.task) + '</div>';
    else if (ph === 'show') h += '<div class="oobig hot"' + scr.ea('show') + '>' + WU.esc(s.show) + '</div>';
    else {
      h += '<div class="oowhy"><span class="oowl"' + scr.ea('whyLabel') + '>' + WU.esc(s.whyLabel) + '</span><span class="oowt"' + WU.editAttr('oddone', 'sets', c.id, 'why') + '>' + WU.esc(c.why) + '</span></div>';
      h += '<div class="oomore"><span' + scr.ea('more') + '>' + WU.esc(s.more) + '</span>' + (st.who ? ' <b data-auto>' + WU.esc(st.who) + '</b>' : '') + '</div>';
    }
    h += '</div>';
    box.querySelector('.layer').innerHTML = h;
    box.querySelectorAll('.ooword').forEach(function (el) { kit.fit(el, 86, 30); });
    kit.fit(box.querySelector('.oowt'), 44, 24);
    if (ph === 'think') bar.redraw(box);
    kit.tap(box.querySelectorAll('.oocard, .oobottom'), function () { keyAction('SPACE'); });
    renderHints();
  }
  function renderHints() {
    var sc = WU.state.teams ? [['S', 'scores']] : [], ph = st.phase, hs;
    if (ph === 'think') hs = [['SPACE', 'stop talking'], ['N', 'other set'], ['Esc', 'home']];
    else if (ph === 'show') hs = [['SPACE', 'show the answer'], ['N', 'other set'], ['Esc', 'home']];
    else hs = [['SPACE', 'next set'], ['P', 'pick a student'], ['Esc', 'home']];
    kit.hints(sh.root, hs.concat(sc), keyAction);
    kit.go(box, hs[0][1], function () { keyAction('SPACE'); });
  }

  /* ---------- flow ---------- */
  function startThink() {
    st.phase = 'think'; render();
    var sec = Math.max(0, Math.min(300, +S().thinkSec || 0));
    if (sec) bar.start(box, sec, function () { if (st && st.phase === 'think') { st.phase = 'show'; render(); } });
  }
  function step() {
    if (st.phase === 'think') { bar.stop(); st.phase = 'show'; WU.sound.slam(); render(); return; }
    if (st.phase === 'show') { st.phase = 'reveal'; WU.sound.ding(); render(); return; }
    next();
  }
  function next() { bar.stop(); st.demo = false; newSet(); WU.sound.pop(); startThink(); }
  function keyAction(k) {
    if (k === 'SPACE') { st.moved = true; step(); }
    else if (k === 'N') { st.moved = true; next(); }
    else if (k === 'P') { if (st.phase === 'reveal') { st.who = kit.student(st.who ? [st.who] : []); WU.sound.clack(); render(); } }
    else if (k === 'S') sh.toggleScores();
    else if (k === 'Esc') WU.go('home');
  }
  function refresh() {
    if (!st) return;
    if (!st.moved) st.demo = !!S().demoShow;
    if (!ok(set())) { bar.stop(); newSet(); startThink(); return; }
    render();
  }

  WU.views.oddone = {
    title: 'Odd One Out',
    teacher: function () {
      if (!st) return null;
      var c = set(), sec = [], info = [];
      if (c && ok(c)) {
        sec.push({ label: 'The odd one out', text: c.odd + '  ' + c['w' + c.odd], huge: true });
        if (c.why) sec.push({ label: 'Why', text: c.why });
        info.push({ label: 'The four', text: [1, 2, 3, 4].map(function (i) { return i + ' ' + c['w' + i]; }).join(' · ') });
      }
      if (st.who) info.push({ label: 'Finds another odd one', text: st.who });
      return { secret: sec, info: info };
    },
    help: function () { return [['Space', 'stop talking / show the answer / next set'], ['N', 'other set'], ['P', 'pick a student (after the answer)'], ['1 - 4', 'team point'], ['S', 'show / hide scores']]; },
    mount: function (el) {
      sh = gram.shell(el, 'oog', 'Odd One Out', 'oddone-sb'); box = sh.box;
      st = { phase: 'think', id: null, demo: !!S().demoShow, who: null, moved: false };
      newSet(); startThink();
      if (document.fonts && document.fonts.ready) document.fonts.ready.then(function () { if (st) render(); });
      offContent = WU.on('content', refresh);
    },
    unmount: function () { bar.stop(); if (offContent) offContent(); if (sh) sh.destroy(); sh = box = st = null; },
    onKey: function (e) {
      if (sh.sb && sh.sb.onKey(e)) return true;
      if (e.code === 'Space') { e.preventDefault(); keyAction('SPACE'); return true; }
      var map = { n: 'N', p: 'P', s: 'S' }, k = map[e.key.toLowerCase()];
      if (k) { keyAction(k); return true; }
    }
  };
})();
