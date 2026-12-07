/* Warm Up: MATCH UP (reading). Sentence beginnings 1-5 on the left, their endings mixed up A-E on the right.
   Pairs read and write the matches (1C 2A ...) while the time bar runs. Space: the endings move next to their beginnings
   one by one. Then the answer (1C 2A ...) and a picked student reads the sentences.
   Keys: Space stop reading / next match / next set, A all matches, N other set, P other student, S scores.
   Content: content/matchup.js through the edit layer (Edit mode, E). */
(function () {
  'use strict';
  var WU = window.WU, kit = WU.kit, gram = WU.gram;
  var MAXP = 5, LET = 'ABCDE';

  var scr = kit.screen({
    game: 'matchup', title: 'Match Up', content: function () { return WU.content.matchupScreen; },
    fields: [
      { type: 'head', label: 'Card' },
      { k: 'tag', label: 'Tag at the top (empty = hide)', type: 'text', max: 30 },
      { k: 'unitShow', label: 'Unit tag', type: 'bool' },
      { k: 'task', label: 'Task while pairs read', type: 'text', max: 60 },
      { k: 'readSec', label: 'Reading time (seconds, 0 = no bar)', type: 'num', min: 0, max: 300 },
      { type: 'head', label: 'The end' },
      { k: 'done', label: 'Line when all are matched', type: 'text', max: 60 },
      { k: 'ask', label: 'Who reads ({name} = the student)', type: 'text', max: 60 }
    ].concat(kit.demoFields)
  });
  var pf = [];
  for (var i = 1; i <= MAXP; i++) {
    pf.push({ type: 'head', label: 'Pair ' + i + (i > 3 ? ' (empty = not used)' : '') });
    pf.push({ k: 'b' + i, label: 'Beginning', type: 'text', max: 90 });
    pf.push({ k: 'e' + i, label: 'Ending', type: 'text', max: 90 });
  }
  WU.registerList('matchup', 'sets', {
    gameTitle: 'Match Up', label: 'Sets',
    defaults: function (l) { return WU.content.matchup[l].sets; },
    norm: function (r) { var o = { unit: r.unit || '', title: r.title || '' }; for (var k = 1; k <= MAXP; k++) { o['b' + k] = r['b' + k] || ''; o['e' + k] = r['e' + k] || ''; } return o; },
    fields: function () { return [{ k: 'title', label: 'Title', type: 'text', max: 40 }, { k: 'unit', label: 'Unit (tag)', type: 'text', max: 50 }].concat(pf); },
    blank: function () { return { unit: '', title: 'My day', b1: 'I get up', e1: 'at seven o\'clock.', b2: 'I have breakfast', e2: 'with my family.', b3: 'I go to school', e3: 'by bus.', b4: '', e4: '', b5: '', e5: '' }; }
  });

  function pairsOf(s) {
    var o = []; if (!s) return o;
    for (var k = 1; k <= MAXP; k++) { var b = String(s['b' + k] || '').trim(), e = String(s['e' + k] || '').trim(); if (b && e) o.push({ n: k, b: b, e: e }); }
    return o;
  }
  function ok(s) { return pairsOf(s).length >= 3; }
  // A mix of 0..n-1 where no ending starts next to its own beginning (so every match must be read).
  function mix(n) {
    var base = [], p, t = 0; for (var j = 0; j < n; j++) base.push(j);
    var fixed = function (q) { return q.some(function (x, i) { return x === i; }); };
    do { p = WU.shuffle(base); t++; } while (t < 200 && n > 1 && fixed(p));
    if (n > 1 && fixed(p)) p = base.map(function (x, i) { return (i + 1) % n; });
    return p;
  }
  WU.engines = WU.engines || {};
  WU.engines.matchup = { pairsOf: pairsOf, ok: ok, mix: mix };

  var sh, box, st, offContent = null, deck = kit.deck(), bar = gram.bar();
  function S() { return scr.get(); }
  function pool() { return WU.list('matchup', 'sets', WU.state.level).filter(ok); }
  function set() { return WU.list('matchup', 'sets', WU.state.level).filter(function (s) { return s.id === st.id; })[0] || null; }
  function sig(s) { return pairsOf(s).map(function (p) { return p.b + '|' + p.e; }).join('/'); }
  function newSet() { var s = deck(pool()); st.id = s ? s.id : null; st.sig = sig(s); st.perm = mix(pairsOf(s).length); st.placed = 0; st.phase = 'read'; st.who = null; }
  // perm[r] = index of the pair whose ending is in row r (letter A + r). letterOf(pair i):
  function letterOf(i) { return LET.charAt(st.perm.indexOf(i)); }
  function answer() { return st.perm.map(function (x, i) { return (i + 1) + letterOf(i); }).join('  '); }
  // Row of ending i now: matched endings sit next to their beginning; the rest keep their mixed order below.
  function rows() {
    var out = {}, r = st.placed;
    st.perm.forEach(function (pi) { if (pi < st.placed) out[pi] = pi; else out[pi] = r++; });
    return out;
  }

  function render() {
    var s = S(), c = set(), ph = st.phase, h = '';
    h += '<div class="ghead">' + kit.chip(s.tag, scr.ea('tag'), '#ffe600') +
      (c && c.title ? '<div class="gpill mutitle"' + WU.editAttr('matchup', 'sets', c.id, 'title') + '>' + WU.esc(c.title) + '</div>' : '') +
      (c && s.unitShow && c.unit && !(st.demo && s.demo) ? '<div class="gpill alt muunit"' + WU.editAttr('matchup', 'sets', c.id, 'unit') + '>' + WU.esc(c.unit) + '</div>' : '') +
      (st.demo && s.demo ? '<div class="demo"' + scr.ea('demo') + '>' + WU.esc(s.demo) + '</div>' : '') + '</div>';
    if (ph === 'read') h += bar.html();
    if (!ok(c)) { h += '<div class="muempty" data-ctrl>No sets for this level yet. Press E to add some.</div>'; box.querySelector('.layer').innerHTML = h; renderHints(); return; }
    var ps = pairsOf(c), n = ps.length, rowH = Math.floor(620 / n), R = rows();
    h += '<div class="mulist" style="--rh:' + rowH + 'px">';
    ps.forEach(function (p, i) {
      var on = i < st.placed;
      h += '<div class="mub' + (on ? ' on' : '') + '" style="top:' + (i * rowH) + 'px"><span class="munum" data-auto>' + (i + 1) + '</span><span class="mut"' + WU.editAttr('matchup', 'sets', c.id, 'b' + p.n) + '>' + WU.esc(p.b) + '</span></div>';
      h += '<div data-mi="' + i + '" class="mue' + (on ? ' on' : '') + (on && i === st.placed - 1 && ph === 'match' ? ' last' : '') + '" style="top:' + (R[i] * rowH) + 'px"><span class="mulet" data-auto>' + letterOf(i) + '</span><span class="mut"' + WU.editAttr('matchup', 'sets', c.id, 'e' + p.n) + '>' + WU.esc(p.e) + '</span></div>';
    });
    h += '</div><div class="mubottom">';
    if (ph === 'read') h += '<div class="mubig"' + scr.ea('task') + '>' + WU.esc(s.task) + '</div>';
    else if (ph === 'match') h += '<div class="mubig" data-auto>' + st.placed + ' / ' + n + '</div>';
    else h += '<div class="muans" data-auto>' + WU.esc(answer()) + '</div><div class="mudone"><div class="mubig small"' + scr.ea('done') + '>' + WU.esc(s.done) + '</div>' + gram.who(s.ask, scr.ea('ask'), st.who) + '</div>';
    h += '</div>';
    var old = {};
    box.querySelectorAll('.mue[data-mi]').forEach(function (el) { old[el.getAttribute('data-mi')] = el.style.top; });
    box.querySelector('.layer').innerHTML = h;
    box.querySelectorAll('.mue[data-mi]').forEach(function (el) {
      var o = old[el.getAttribute('data-mi')], nw = el.style.top;
      if (o == null || o === nw) return;
      el.style.transition = 'none'; el.style.top = o; void el.offsetWidth; el.style.transition = ''; el.style.top = nw;
    });
    box.querySelectorAll('.mut').forEach(function (el) { kit.fit(el, Math.min(40, rowH - 44), 20); });
    if (ph === 'read') bar.redraw(box);
    kit.tap(box.querySelectorAll('.mub, .mue'), function () { keyAction('SPACE'); });
    renderHints();
  }
  function renderHints() {
    var sc = WU.state.teams ? [['S', 'scores']] : [], ph = st.phase, hs;
    if (ph === 'read') hs = [['SPACE', 'check the matches'], ['N', 'other set'], ['Esc', 'home']];
    else if (ph === 'match') hs = [['SPACE', 'next match'], ['A', 'all matches'], ['N', 'other set'], ['Esc', 'home']];
    else hs = [['SPACE', 'next set'], ['P', 'other student'], ['Esc', 'home']];
    kit.hints(sh.root, hs.concat(sc), keyAction);
    kit.go(box, hs[0][1], function () { keyAction('SPACE'); });
  }

  /* ---------- flow ---------- */
  function startRead() {
    st.phase = 'read'; st.placed = 0; render();
    var sec = Math.max(0, Math.min(300, +S().readSec || 0));
    if (sec) bar.start(box, sec, function () { if (st && st.phase === 'read') { st.phase = 'match'; render(); } });
  }
  function finish() { bar.stop(); st.placed = pairsOf(set()).length; st.phase = 'done'; st.who = kit.student(); WU.sound.ding(); render(); }
  function step() {
    if (st.phase === 'read') { bar.stop(); st.phase = 'match'; WU.sound.slam(); render(); return; }
    if (st.phase === 'match') { st.placed++; WU.sound.pop(); if (st.placed >= pairsOf(set()).length) finish(); else render(); return; }
    next();
  }
  function next() { bar.stop(); st.demo = false; newSet(); WU.sound.pop(); startRead(); }
  function keyAction(k) {
    if (k === 'SPACE') { st.moved = true; step(); }
    else if (k === 'A') { if (st.phase !== 'done') { st.moved = true; finish(); } }
    else if (k === 'N') { st.moved = true; next(); }
    else if (k === 'P') { if (st.phase === 'done') { st.who = kit.student(st.who ? [st.who] : []); WU.sound.clack(); render(); } }
    else if (k === 'S') sh.toggleScores();
    else if (k === 'Esc') WU.go('home');
  }
  function refresh() {
    if (!st) return;
    if (!st.moved) st.demo = !!S().demoShow;
    var c = set();
    if (!ok(c)) { bar.stop(); newSet(); startRead(); return; }
    if (sig(c) !== st.sig) {
      if (pairsOf(c).length !== st.perm.length) { st.perm = mix(pairsOf(c).length); st.placed = Math.min(st.placed, st.perm.length); }
      st.sig = sig(c);
    }
    render();
  }

  WU.views.matchup = {
    title: 'Match Up',
    teacher: function () {
      if (!st) return null;
      var c = set(), sec = [], info = [];
      if (ok(c)) {
        sec.push({ label: 'The matches', text: answer(), huge: true });
        sec.push({ label: 'The sentences', html: pairsOf(c).map(function (p, i) { return '<b>' + (i + 1) + letterOf(i) + '</b> ' + WU.esc(p.b + ' ' + p.e); }).join('<br>') });
        info.push({ label: 'Matched', text: st.placed + ' / ' + pairsOf(c).length });
      }
      if (st.who && st.phase === 'done') info.push({ label: 'Reads the sentences', text: st.who });
      return { secret: sec, info: info };
    },
    help: function () { return [['Space', 'stop reading / next match / next set'], ['A', 'show all the matches'], ['N', 'other set'], ['P', 'other student (at the end)'], ['1 - 4', 'team point'], ['S', 'show / hide scores']]; },
    mount: function (el) {
      sh = gram.shell(el, 'mug', 'Match Up', 'matchup-sb'); box = sh.box;
      st = { phase: 'read', id: null, sig: '', perm: [], placed: 0, demo: !!S().demoShow, who: null, moved: false };
      newSet(); startRead();
      if (document.fonts && document.fonts.ready) document.fonts.ready.then(function () { if (st) render(); });
      offContent = WU.on('content', refresh);
    },
    unmount: function () { bar.stop(); if (offContent) offContent(); if (sh) sh.destroy(); sh = box = st = null; },
    onKey: function (e) {
      if (sh.sb && sh.sb.onKey(e)) return true;
      if (e.code === 'Space') { e.preventDefault(); keyAction('SPACE'); return true; }
      var map = { a: 'A', n: 'N', p: 'P', s: 'S' }, k = map[e.key.toLowerCase()];
      if (k) { keyAction(k); return true; }
    }
  };
})();
