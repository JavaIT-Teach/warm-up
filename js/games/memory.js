/* Warm Up: MEMORY MATCH (reading + vocabulary). Twelve cards lie face down: six pairs from the taught units (a word and
   its picture, a word and its meaning, a command and its report...). Optional first look: every card shows for a few
   seconds. Then teams take turns: tap two cards (or move with the arrows and press Enter). A pair stays open, the team
   reads it aloud and gets a point, and plays again. No pair: everyone reads both cards, Space turns them back, next team.
   Keys: tap a card / arrows + Enter flip, Space look / turn back / next set, A show every pair, N other set,
   P pick a student, S scores, 1 - 4 team point.
   Content: content/memory.js through the edit layer (Edit mode, E). */
(function () {
  'use strict';
  var WU = window.WU, kit = WU.kit, gram = WU.gram;

  var scr = kit.screen({
    game: 'memory', title: 'Memory Match', content: function () { return WU.content.memoryScreen; },
    fields: [
      { type: 'head', label: 'Card' },
      { k: 'tag', label: 'Tag at the top (empty = hide)', type: 'text', max: 30 },
      { k: 'unitShow', label: 'Unit tag', type: 'bool' },
      { k: 'pics', label: 'Pictures on the cards', type: 'bool', on: 'On', off: 'Off' },
      { k: 'task', label: 'Task line (a turn)', type: 'text', max: 60 },
      { k: 'turnLabel', label: 'Label before the team on turn', type: 'text', max: 12 },
      { k: 'pairsLabel', label: 'Label of the pairs counter', type: 'text', max: 12 },
      { type: 'head', label: 'First look' },
      { k: 'lookSec', label: 'Seconds every card shows at the start (0 = no look)', type: 'num', min: 0, max: 30 },
      { k: 'look', label: 'Line during the first look', type: 'text', max: 70 },
      { type: 'head', label: 'Pairs' },
      { k: 'pair', label: 'Line when a pair is found', type: 'text', max: 60 },
      { k: 'nopair', label: 'Line when it is not a pair', type: 'text', max: 70 },
      { k: 'done', label: 'Line when every pair is found', type: 'text', max: 60 }
    ].concat(kit.demoFields)
  });
  var PF = [];
  for (var i = 1; i <= 6; i++) PF.push(i);
  WU.registerList('memory', 'sets', {
    gameTitle: 'Memory Match', label: 'Card sets',
    defaults: function (l) { return WU.content.memory[l].sets; },
    norm: function (r) {
      var o = { unit: r.unit || '', title: r.title || '' };
      PF.forEach(function (k) { o['a' + k] = r['a' + k] || ''; o['b' + k] = r['b' + k] || ''; o['p' + k] = r['p' + k] || ''; });
      return o;
    },
    fields: function () {
      var f = [{ k: 'unit', label: 'Unit (tag)', type: 'text', max: 50 }, { k: 'title', label: 'Title', type: 'text', max: 40 }];
      PF.forEach(function (k) {
        f.push({ k: 'a' + k, label: 'Pair ' + k + ': card A', type: 'text', max: 60 });
        f.push({ k: 'b' + k, label: 'Pair ' + k + ': card B (empty = picture only)', type: 'text', max: 70 });
        f.push({ k: 'p' + k, label: 'Pair ' + k + ': picture on card B', type: 'pic' });
      });
      return f;
    },
    blank: function () { return { unit: '', title: 'My things', a1: 'a bag', b1: '', p1: 'bag', a2: 'a pen', b2: '', p2: 'pen', a3: 'a book', b3: '', p3: 'book', a4: 'a ruler', b4: '', p4: 'ruler' }; }
  });

  // The pairs in use: [{ k: 1, a, b, p }]. A pair needs card A and (card B or a picture).
  function pairsOf(s, pics) {
    var o = [];
    PF.forEach(function (k) {
      var a = String(s && s['a' + k] || '').trim(), b = String(s && s['b' + k] || '').trim(), p = s && s['p' + k] || '';
      var hasPic = pics !== false && p && (WU.PICS[p] || String(p).indexOf('u:') === 0);
      if (a && (b || hasPic)) o.push({ k: k, a: a, b: b, p: hasPic ? p : '' });
    });
    return o;
  }
  function ok(s) { return pairsOf(s).length >= 4; }
  function lookSec(S) { return Math.max(0, Math.min(30, +S.lookSec || 0)); }
  WU.engines = WU.engines || {};
  WU.engines.memory = { ok: ok, pairsOf: pairsOf, lookSec: lookSec };

  var sh, box, st, offContent = null, deck = kit.deck(), bar = gram.bar(), turns = kit.turns();
  function S() { return scr.get(); }
  function pool() { return WU.list('memory', 'sets', WU.state.level).filter(ok); }
  function set() { return WU.list('memory', 'sets', WU.state.level).filter(function (x) { return x.id === st.id; })[0] || null; }
  function newSet() {
    bar.stop(); var s = deck(pool());
    st.id = s ? s.id : null; st.phase = 'ready'; st.open = []; st.found = {}; st.cur = 0; st.who = null;
    var cards = [];
    if (s) pairsOf(s, S().pics).forEach(function (p) { cards.push({ k: p.k, side: 'a' }); cards.push({ k: p.k, side: 'b' }); });
    st.cards = WU.shuffle(cards);
  }
  function pairOf(k) { var s = set(); return pairsOf(s, S().pics).filter(function (p) { return p.k === k; })[0] || null; }
  function nFound() { return Object.keys(st.found).length; }
  function isUp(i) { var c = st.cards[i]; return st.phase === 'look' || st.phase === 'all' || st.found[c.k] != null || st.open.indexOf(i) >= 0; }

  function cardFace(c) {
    var s = set(), p = pairOf(c.k); if (!p) return '';
    if (c.side === 'a') return '<div class="mmtext"' + WU.editAttr('memory', 'sets', s.id, 'a' + c.k) + '>' + WU.esc(p.a) + '</div>';
    var h = '';
    if (p.p) h += '<div class="mmpic' + (p.b ? ' small' : '') + '"' + WU.editAttr('memory', 'sets', s.id, 'p' + c.k) + '>' + WU.pic(p.p) + '</div>';
    if (p.b) h += '<div class="mmtext b"' + WU.editAttr('memory', 'sets', s.id, 'b' + c.k) + '>' + WU.esc(p.b) + '</div>';
    return h;
  }
  function render() {
    var s = S(), t = set(), ph = st.phase, h = '';
    var demo = st.demo && s.demo;
    h += '<div class="ghead">' + kit.chip(s.tag, scr.ea('tag'), '#ff7ad9') +
      (t && s.unitShow && t.unit && !demo ? '<div class="gpill alt mmunit"' + WU.editAttr('memory', 'sets', t.id, 'unit') + '>' + WU.esc(t.unit) + '</div>' : '') +
      (demo ? '<div class="demo"' + scr.ea('demo') + '>' + WU.esc(s.demo) + '</div>' : '') + '</div>';
    if (ph === 'look') h += bar.html();
    if (!t) { h += '<div class="mmempty" data-ctrl>No card sets for this level yet. Press E to add some.</div>'; box.querySelector('.layer').innerHTML = h; renderHints(); return; }
    h += '<div class="mmgrid' + (st.cards.length <= 8 ? ' few' : '') + '">';
    st.cards.forEach(function (c, i) {
      var up = isUp(i), f = st.found[c.k];
      var cls = 'mmcard' + (up ? ' up' : '') + (f != null ? ' found' : '') + (ph === 'miss' && st.open.indexOf(i) >= 0 ? ' miss' : '') +
        (ph === 'match' && st.open.indexOf(i) >= 0 ? ' hit' : '') + (st.kb && i === st.cur && ph === 'play' ? ' cur' : '');
      var col = f != null && f >= 0 ? (WU.TEAM_COLORS[WU.state.teamColors[f % Math.max(1, WU.state.teams)]] || '') : '';
      h += '<div class="' + cls + '" data-i="' + i + '"' + (col ? ' style="--mm:' + col + '"' : '') + '>';
      h += up ? '<div class="mmface">' + cardFace(c) + '</div>' : '<div class="mmback" data-auto><span>' + (i + 1) + '</span></div>';
      h += '</div>';
    });
    h += '</div><div class="mmside">';
    h += '<div class="mmtitle"' + WU.editAttr('memory', 'sets', t.id, 'title') + '>' + WU.esc(t.title) + '</div>';
    h += '<div class="mmcount"><span class="mmcl"' + scr.ea('pairsLabel') + '>' + WU.esc(s.pairsLabel) + '</span><span class="mmcn" data-auto>' + nFound() + ' / ' + (st.cards.length / 2) + '</span></div>';
    if (turns.on() && (ph === 'play' || ph === 'match' || ph === 'miss')) {
      h += '<div class="mmturn" style="background:' + turns.color() + '"><span' + scr.ea('turnLabel') + '>' + WU.esc(s.turnLabel) + '</span> <b data-auto>' + WU.esc(turns.name()) + '</b></div>';
    }
    if (ph === 'ready' || ph === 'look') h += '<div class="mmsay"' + scr.ea('look') + '>' + WU.esc(s.look) + '</div>';
    else if (ph === 'play') h += '<div class="mmsay"' + scr.ea('task') + '>' + WU.esc(s.task) + '</div>';
    else if (ph === 'match') h += '<div class="mmsay hot"' + scr.ea('pair') + '>' + WU.esc(s.pair) + '</div>';
    else if (ph === 'miss') h += '<div class="mmsay no"' + scr.ea('nopair') + '>' + WU.esc(s.nopair) + '</div>';
    else if (ph === 'done') h += '<div class="mmsay hot"' + scr.ea('done') + '>' + WU.esc(s.done) + '</div>';
    if (st.who) h += '<div class="mmwho" data-auto>' + WU.esc(st.who) + '</div>';
    h += '</div>';
    box.querySelector('.layer').innerHTML = h;
    box.querySelectorAll('.mmtext').forEach(function (el) { kit.fit(el, el.classList.contains('b') ? 40 : 46, 18); });
    kit.fit(box.querySelector('.mmtitle'), 52, 26);
    box.querySelectorAll('.mmsay').forEach(function (el) { kit.fit(el, 40, 22); });
    if (ph === 'look') bar.redraw(box);
    kit.tap(box.querySelectorAll('.mmcard'), function (el) { flip(+el.getAttribute('data-i')); });
    renderHints();
  }
  function hintList() {
    var ph = st.phase;
    if (ph === 'ready') return [['SPACE', lookSec(S()) ? 'look' : 'start'], ['N', 'other set'], ['Esc', 'home']];
    if (ph === 'look') return [['SPACE', 'hide now'], ['Esc', 'home']];
    if (ph === 'play') return [['SPACE', 'tap two cards'], ['A', 'show all'], ['N', 'other set'], ['P', 'pick a student'], ['Esc', 'home']];
    if (ph === 'match') return [['SPACE', 'play again'], ['P', 'pick a student'], ['Esc', 'home']];
    if (ph === 'miss') return [['SPACE', 'turn back'], ['Esc', 'home']];
    return [['SPACE', 'next set'], ['P', 'pick a student'], ['Esc', 'home']];
  }
  function renderHints() {
    var hs = hintList().concat(WU.state.teams ? [['S', 'scores']] : []);
    kit.hints(sh.root, hs, keyAction);
    kit.go(box, hs[0][1], function () { keyAction('SPACE'); });
  }

  /* ---------- flow ---------- */
  function start() {
    st.moved = true;
    if (lookSec(S())) {
      st.phase = 'look'; WU.sound.slam(); render();
      bar.start(box, lookSec(S()), function () { if (st && st.phase === 'look') play(); });
    } else play();
  }
  function play() { bar.stop(); st.phase = 'play'; st.open = []; WU.sound.clack(); render(); }
  function flip(i) {
    var ph = st.phase;
    if (ph === 'ready') { start(); return; }
    if (ph === 'match') { st.open = []; st.phase = 'play'; }
    else if (ph === 'miss') { turnBack(); return; }
    if (st.phase !== 'play') { keyAction('SPACE'); return; }
    var c = st.cards[i]; if (!c || st.found[c.k] != null || st.open.indexOf(i) >= 0) return;
    st.cur = i; st.open.push(i); st.moved = true; WU.sound.pop();
    if (st.open.length === 2) {
      var a = st.cards[st.open[0]], b = st.cards[st.open[1]];
      if (a.k === b.k) {
        var team = turns.on() ? turns.cur() : -1;
        st.found[a.k] = team; WU.sound.ding();
        if (team != null && team >= 0 && sh.sb) sh.sb.add(team, 1);
        st.phase = nFound() * 2 >= st.cards.length ? 'done' : 'match';
      } else { st.phase = 'miss'; WU.sound.beep(260); }
    }
    render();
  }
  function turnBack() { st.open = []; st.phase = 'play'; turns.next(); WU.sound.clack(); render(); }
  function step() {
    var ph = st.phase;
    if (ph === 'ready') { start(); return; }
    if (ph === 'look') { play(); return; }
    if (ph === 'play') { if (st.kb) flip(st.cur); return; }
    if (ph === 'match') { st.open = []; st.phase = 'play'; render(); return; }
    if (ph === 'miss') { turnBack(); return; }
    st.demo = false; newSet(); WU.sound.pop(); render();
  }
  function move(d) {
    if (st.phase !== 'play') return;
    var n = st.cards.length, cols = n <= 8 ? 4 : 4;
    st.kb = true;
    st.cur = d === 'L' ? (st.cur + n - 1) % n : d === 'R' ? (st.cur + 1) % n : d === 'U' ? (st.cur + n - cols) % n : (st.cur + cols) % n;
    render();
  }
  function keyAction(k) {
    if (k === 'SPACE') step();
    else if (k === 'ENTER') { if (st.phase === 'play') { st.kb = true; flip(st.cur); } else step(); }
    else if (k === 'A') { if (st.phase === 'play' || st.phase === 'match' || st.phase === 'miss') { bar.stop(); st.phase = 'all'; st.moved = true; WU.sound.ding(); render(); } }
    else if (k === 'N') { st.moved = true; st.demo = false; newSet(); turns.reset(); WU.sound.pop(); render(); }
    else if (k === 'P') { st.who = kit.student(st.who ? [st.who] : []); WU.sound.clack(); render(); }
    else if (k === 'S') sh.toggleScores();
    else if (k === 'Esc') WU.go('home');
  }
  function refresh() {
    if (!st) return;
    if (!st.moved) st.demo = !!S().demoShow;
    var t = set();
    if (!ok(t) || pairsOf(t, S().pics).length * 2 !== st.cards.length) newSet();
    render();
  }

  WU.views.memory = {
    title: 'Memory Match',
    teacher: function () {
      if (!st) return null;
      var t = set(), sec = [], info = [];
      if (t) {
        var where = {};
        st.cards.forEach(function (c, i) { (where[c.k] = where[c.k] || []).push(i + 1); });
        sec.push({ label: (t.title || 'The pairs') + ' (card numbers)', text: pairsOf(t, S().pics).map(function (p) { return (where[p.k] || []).join(' + ') + ': ' + p.a + ' = ' + (p.b || '(picture)'); }).join('  ·  ') });
        info.push({ label: 'Pairs found', text: nFound() + ' / ' + (st.cards.length / 2) });
      }
      if (st.who) info.push({ label: 'Picked', text: st.who });
      return { secret: sec, info: info };
    },
    help: function () {
      return [['Tap a card', 'flip it (two cards a turn)'], ['Arrows + Enter', 'choose a card and flip it'], ['Space', 'first look / play again / turn back / next set'],
        ['A', 'show every pair'], ['N', 'other set'], ['P', 'pick a student'], ['1 - 4', 'team point'], ['S', 'show / hide scores']];
    },
    mount: function (el) {
      sh = gram.shell(el, 'mmg', 'Memory Match', 'memory-sb'); box = sh.box;
      st = { phase: 'ready', id: null, cards: [], open: [], found: {}, cur: 0, kb: false, demo: !!S().demoShow, who: null, moved: false };
      turns.reset(); newSet(); render();
      if (document.fonts && document.fonts.ready) document.fonts.ready.then(function () { if (st) render(); });
      offContent = WU.on('content', refresh);
    },
    unmount: function () { bar.stop(); if (offContent) offContent(); if (sh) sh.destroy(); sh = box = st = null; },
    onKey: function (e) {
      if (sh.sb && sh.sb.onKey(e)) return true;
      if (e.code === 'Space') { e.preventDefault(); keyAction('SPACE'); return true; }
      if (e.key === 'Enter') { e.preventDefault(); keyAction('ENTER'); return true; }
      var arr = { ArrowLeft: 'L', ArrowRight: 'R', ArrowUp: 'U', ArrowDown: 'D' }[e.key];
      if (arr) { e.preventDefault(); move(arr); return true; }
      var map = { a: 'A', n: 'N', p: 'P', s: 'S' }, k = map[e.key.toLowerCase()];
      if (k) { keyAction(k); return true; }
    }
  };
})();
