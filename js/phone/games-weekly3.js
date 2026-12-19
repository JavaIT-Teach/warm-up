/* Warm Up on a phone: Memory Match, Clue Bingo and Fill the Gaps (weekly games of 2026-12-19, see js/phone/shell.js).
   Content and screen texts come from the board games through the edit layer (WU.list), so teacher edits show here too. */
(function () {
  'use strict';
  var WU = window.WU, P = WU.phone, esc = WU.esc;

  /* ======================= MEMORY MATCH ======================= */
  // Twelve cards face down. Tap two: a pair stays open, no pair turns back. Find every pair in as few turns as you can.
  P.games.memory = (function () {
    var body, ctx, st, deck = WU.kit.deck(), timer = null, E = function () { return WU.engines.memory; };
    function pool() { return WU.list('memory', 'sets', ctx.level).filter(E().ok); }
    function stop() { if (timer) clearTimeout(timer); timer = null; }
    function newSet() {
      stop(); var s = deck(pool()); if (!s) { ctx.empty(); return; }
      var pairs = E().pairsOf(s, ctx.S.pics), cards = [];
      pairs.forEach(function (p) { cards.push({ p: p, side: 'a' }); cards.push({ p: p, side: 'b' }); });
      st = { s: s, cards: WU.shuffle(cards), open: [], found: {}, turns: 0, look: E().lookSec(ctx.S) > 0 };
      render();
      if (st.look) timer = setTimeout(function () { if (st) { st.look = false; render(); } }, E().lookSec(ctx.S) * 1000);
    }
    function nFound() { return Object.keys(st.found).length; }
    function flip(i) {
      if (st.look) { stop(); st.look = false; }
      var c = st.cards[i]; if (!c || st.found[c.p.k] || st.open.indexOf(i) >= 0 || st.open.length >= 2) return;
      st.open.push(i); WU.sound.pop();
      if (st.open.length === 2) {
        st.turns++;
        var a = st.cards[st.open[0]], b = st.cards[st.open[1]];
        if (a.p.k === b.p.k) { st.found[a.p.k] = true; st.open = []; ctx.score(true); WU.sound.ding(); }
        else { ctx.score(false); WU.sound.beep(260); render(); stop(); timer = setTimeout(function () { if (st) { st.open = []; render(); } }, 1400); return; }
      }
      render();
    }
    function face(c) {
      if (c.side === 'a') return '<span class="mmp-t">' + esc(c.p.a) + '</span>';
      return (c.p.p ? '<span class="mmp-pic">' + WU.pic(c.p.p) + '</span>' : '') + (c.p.b ? '<span class="mmp-t b">' + esc(c.p.b) + '</span>' : '');
    }
    function render() {
      var S = ctx.S, s = st.s, done = nFound() * 2 >= st.cards.length, h = '';
      h += '<div class="prow">' + (s.unit && S.unitShow ? '<span class="ptag" style="background:#ff7ad9">' + esc(s.unit) + '</span>' : '') +
        '<span class="ptag" style="background:#0d0d0d;color:#fff">' + esc(S.pairsLabel || 'PAIRS') + ' ' + nFound() + ' / ' + (st.cards.length / 2) + '</span></div>';
      if (s.title) h += '<div class="pbig">' + esc(s.title) + '</div>';
      h += '<p class="pnote">' + esc(st.look ? S.look : done ? S.done : S.task) + '</p>';
      h += '<div class="mmp-grid">' + st.cards.map(function (c, i) {
        var up = st.look || done || st.found[c.p.k] || st.open.indexOf(i) >= 0;
        return '<button class="mmp-card' + (up ? ' up' : '') + (st.found[c.p.k] ? ' found' : '') + '" data-i="' + i + '">' + (up ? face(c) : '<b>' + (i + 1) + '</b>') + '</button>';
      }).join('') + '</div>';
      if (done) h += '<div class="pbanner ok">' + 'ALL PAIRS! ' + st.turns + ' turns</div>';
      body.innerHTML = h;
      body.querySelectorAll('.mmp-card').forEach(function (b) { b.onclick = function () { flip(+b.getAttribute('data-i')); }; });
      ctx.actions(done ? [{ label: 'Next set', on: newSet }] : st.look ? [{ label: 'Start', on: function () { stop(); st.look = false; render(); } }] : [{ label: 'Other set', alt: true, on: newSet }]);
    }
    return { mount: function (b, c) { body = b; ctx = c; newSet(); }, unmount: function () { stop(); body = ctx = st = null; } };
  })();

  /* ======================= CLUE BINGO ======================= */
  // The phone fills your grid with words of the game. Read each clue: tap the word if it is in your grid, or "Not in my grid".
  // A full line (or the whole grid when it has 6 words or fewer) = BINGO!
  P.games.bingo = (function () {
    var body, ctx, st, deck = WU.kit.deck(), E = function () { return WU.engines.bingo; };
    function pool() { return WU.list('bingo', 'items', ctx.level).filter(E().ok); }
    function newGame() {
      var list = pool(); if (list.length < 4) { ctx.empty(); return; }
      var got = WU.kit.drawN(deck, list, Math.min(E().N, list.length)), n = Math.min(E().gridN(ctx.S) <= 6 ? 6 : 9, got.length);
      st = { all: got, grid: WU.shuffle(got.slice()).slice(0, n), order: WU.shuffle(got.slice()), k: 0, hit: {}, res: null, won: false };
      render();
    }
    function cols() { return 3; }
    function lines() {
      var n = st.grid.length, c = cols(), out = [], r, k;
      if (n !== 9) { out.push(st.grid.map(function (x, i) { return i; })); return out; }
      for (r = 0; r < 3; r++) out.push([r * 3, r * 3 + 1, r * 3 + 2]);
      for (k = 0; k < 3; k++) out.push([k, k + 3, k + 6]);
      out.push([0, 4, 8]); out.push([2, 4, 6]);
      return out;
    }
    function bingo() { return lines().some(function (l) { return l.every(function (i) { return st.hit[i]; }); }); }
    function cur() { return st.order[st.k]; }
    function answer(i) {
      if (st.res || st.won) return;
      var it = cur(), at = st.grid.indexOf(it);
      if (i === -1) { st.res = at < 0 ? 'ok' : 'no'; }
      else if (st.grid[i] === it) { st.hit[i] = true; st.res = 'ok'; }
      else st.res = 'no';
      if (st.res === 'no' && at >= 0) st.hit[at] = true; // the word was in the grid: it is crossed out anyway
      ctx.score(st.res === 'ok'); if (st.res === 'ok') WU.sound.ding(); else WU.sound.beep(260);
      if (bingo()) { st.won = true; WU.sound.ding(); }
      render();
    }
    function next() { st.res = null; st.k++; if (st.k >= st.order.length) { st.k = st.order.length; } render(); }
    function render() {
      var S = ctx.S, it = cur(), h = '', over = !it;
      h += '<div class="prow"><span class="ptag" style="background:#00b3a4">' + esc(S.tag || 'CLUE BINGO') + '</span>' +
        '<span class="ptag" style="background:#0d0d0d;color:#fff">' + esc(S.clueLabel || 'CLUE') + ' ' + Math.min(st.k + 1, st.order.length) + ' / ' + st.order.length + '</span></div>';
      h += '<div class="bgp-grid' + (st.grid.length === 9 ? '' : ' six') + '">' + st.grid.map(function (w, i) {
        return '<button class="bgp-cell' + (st.hit[i] ? ' hit' : '') + '" data-i="' + i + '">' + esc(w.word) + '</button>';
      }).join('') + '</div>';
      if (st.won) h += '<div class="pbanner ok">BINGO!</div><p class="pnote">' + esc(S.rule || '') + '</p>';
      else if (over) h += '<div class="pbanner no">' + esc(S.done || 'All the clues are out!') + '</div>';
      else {
        var pic = S.pics && it.pic && WU.PICS[it.pic];
        h += '<div class="pcard2 bgp-clue">' + (pic ? '<span class="bgp-pic">' + WU.pic(it.pic) + '</span>' : '') + '<b>' + esc(it.clue).replace(/_{3,}/g, '____') + '</b></div>';
        if (st.res) h += '<div class="pbanner ' + st.res + '">' + (st.res === 'ok' ? 'Yes! ' : 'No: ') + esc(it.word) + (st.grid.indexOf(it) < 0 ? ' (not in your grid)' : '') + '</div>';
        else h += '<p class="pnote">' + esc(S.find || '') + '</p>';
      }
      body.innerHTML = h;
      body.querySelectorAll('.bgp-cell').forEach(function (b) { b.onclick = function () { answer(+b.getAttribute('data-i')); }; });
      if (st.won || over) ctx.actions([{ label: 'New game', on: newGame }]);
      else if (st.res) ctx.actions([{ label: 'Next clue', on: next }]);
      else ctx.actions([{ label: 'Not in my grid', alt: true, on: function () { answer(-1); } }]);
    }
    return { mount: function (b, c) { body = b; ctx = c; newGame(); }, unmount: function () { body = ctx = st = null; } };
  })();

  /* ======================= FILL THE GAPS ======================= */
  // Tap a word, then tap its gap (tap a full gap to empty it). Check marks every gap and shows the right words.
  P.games.gapfill = (function () {
    var body, ctx, st, deck = WU.kit.deck(), E = function () { return WU.engines.gapfill; };
    function pool() { return WU.list('gapfill', 'texts', ctx.level).filter(E().ok); }
    function newText() {
      var t = deck(pool()); if (!t) { ctx.empty(); return; }
      st = { t: t, P: E().parse(t.text), bank: E().bankOf(t), put: {}, sel: null, done: false };
      render();
    }
    function usedBy(b) { for (var g in st.put) if (st.put[g] === b) return +g; return -1; }
    function tapWord(b) { if (st.done || usedBy(b) >= 0) return; st.sel = st.sel === b ? null : b; render(); }
    function tapGap(g) {
      if (st.done) return;
      if (st.put[g] != null) { delete st.put[g]; render(); return; }
      if (st.sel == null) return;
      st.put[g] = st.sel; st.sel = null; WU.sound.pop(); render();
    }
    function check() {
      st.done = true; var all = true;
      st.P.gaps.forEach(function (gap, g) { var okk = st.put[g] != null && E().fits(st.bank[st.put[g]], gap); if (!okk) all = false; ctx.score(okk); });
      if (all) WU.sound.ding(); else WU.sound.beep(300);
      render();
    }
    function render() {
      var S = ctx.S, t = st.t, h = '';
      h += '<div class="prow">' + (t.unit && S.unitShow ? '<span class="ptag" style="background:#7a5cff;color:#fff">' + esc(t.unit) + '</span>' : '') + '</div>';
      if (t.title) h += '<div class="pbig">' + esc(t.title) + '</div>';
      h += '<div class="pcard2 gfp-text"><p>' + st.P.parts.map(function (p) {
        if (p.t != null) return esc(p.t);
        var b = st.put[p.g], cls = 'gfp-gap' + (b != null ? ' full' : '');
        if (st.done) cls += b != null && E().fits(st.bank[b], st.P.gaps[p.g]) ? ' ok' : ' no';
        var inner = b != null ? esc(st.bank[b]) : '&nbsp;';
        if (st.done && !(b != null && E().fits(st.bank[b], st.P.gaps[p.g]))) inner = (b != null ? '<s>' + esc(st.bank[b]) + '</s> ' : '') + '<b>' + esc(p.ans) + '</b>';
        return '<button class="' + cls + '" data-g="' + p.g + '"><i>' + (p.g + 1) + '</i>' + inner + '</button>';
      }).join('') + '</p></div>';
      if (!st.done) {
        h += '<div class="gfp-bank">' + st.bank.map(function (w, i) {
          return '<button class="gfp-chip' + (usedBy(i) >= 0 ? ' used' : '') + (st.sel === i ? ' sel' : '') + '" data-b="' + i + '">' + esc(w) + '</button>';
        }).join('') + '</div>';
        h += '<p class="pnote">' + esc(S.place || '') + '</p>';
      } else if (E().extras(t).length) h += '<p class="pnote">Extra words: ' + esc(E().extras(t).join(', ')) + '</p>';
      body.innerHTML = h;
      body.querySelectorAll('.gfp-chip').forEach(function (b) { b.onclick = function () { tapWord(+b.getAttribute('data-b')); }; });
      body.querySelectorAll('.gfp-gap').forEach(function (b) { b.onclick = function () { tapGap(+b.getAttribute('data-g')); }; });
      var full = Object.keys(st.put).length >= st.P.gaps.length;
      ctx.actions(st.done ? [{ label: 'Next text', on: newText }] : [{ label: 'Check', disabled: !full, on: check }]);
    }
    return { mount: function (b, c) { body = b; ctx = c; newText(); }, unmount: function () { body = ctx = st = null; } };
  })();
})();
