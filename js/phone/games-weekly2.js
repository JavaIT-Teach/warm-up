/* Warm Up on a phone: Melting Snowman, Letter Race and Running Dictation (weekly games of 2026-12-12, see js/phone/shell.js).
   Content and screen texts come from the board games through the edit layer (WU.list), so teacher edits show here too. */
(function () {
  'use strict';
  var WU = window.WU, P = WU.phone, esc = WU.esc;

  /* ======================= MELTING SNOWMAN ======================= */
  // Tap letters. Wrong letters melt the snowman; find the word first. The phone shows the word at the end.
  P.games.snowman = (function () {
    var body, ctx, st, deck = WU.kit.deck(), E = function () { return WU.engines.snowman; };
    function pool() { return WU.list('snowman', 'words', ctx.level).filter(E().ok); }
    function newWord() {
      var w = deck(pool()); if (!w) { ctx.empty(); return; }
      st = { w: w, got: [], wrong: [], phase: 'play' };
      if (ctx.S.freeFirst) { var c = E().letters(w.word)[0]; if (c) st.got.push(c); }
      render();
    }
    function guess(c) {
      if (st.phase !== 'play' || st.got.indexOf(c) >= 0 || st.wrong.indexOf(c) >= 0) return;
      if (E().letters(st.w.word).indexOf(c) >= 0) {
        st.got.push(c);
        if (E().solved(st.w.word, st.got)) { st.phase = 'won'; ctx.score(true); WU.sound.ding(); } else WU.sound.pop();
      } else {
        st.wrong.push(c); WU.sound.beep(260);
        if (st.wrong.length >= E().meltsOf(ctx.S)) { st.phase = 'lost'; ctx.score(false); WU.sound.buzzer(); }
      }
      render();
    }
    function render() {
      var S = ctx.S, w = st.w, max = E().meltsOf(S), h = '', end = st.phase !== 'play';
      h += '<div class="prow">' + (w.unit && S.unitShow ? '<span class="ptag" style="background:#8fdcff">' + esc(w.unit) + '</span>' : '') +
        '<span class="ptag" style="background:#0d0d0d;color:#fff">' + esc(S.meltLabel || 'MELTED') + ' ' + st.wrong.length + ' / ' + max + '</span></div>';
      h += '<div class="smp-top"><div class="smp-man">' + E().svg(E().gone(st.wrong.length, max), Math.min(1, st.wrong.length / max)) + '</div>' +
        '<div class="smp-clue">' + (S.pics && w.pic && WU.PICS[w.pic] ? '<div class="smp-pic">' + WU.pic(w.pic) + '</div>' : '') + '<p class="pnote big">' + esc(w.clue) + '</p></div></div>';
      h += '<div class="smp-word">' + String(w.word).split(' ').map(function (wd) {
        return '<span class="smp-w">' + wd.split('').map(function (ch) {
          var lc = ch.toLowerCase();
          if (!/[a-z]/.test(lc)) return '<b class="smp-ch">' + esc(ch) + '</b>';
          var on = st.got.indexOf(lc) >= 0;
          return '<b class="smp-t' + (on ? ' on' : end ? ' miss' : '') + '">' + (on || end ? esc(ch.toUpperCase()) : '') + '</b>';
        }).join('') + '</span>';
      }).join('') + '</div>';
      if (!end) {
        h += '<div class="smp-keys">' + E().ABC.map(function (c) {
          var cls = st.got.indexOf(c) >= 0 ? ' right' : st.wrong.indexOf(c) >= 0 ? ' wrong' : '';
          return '<button class="smp-key' + cls + '" data-c="' + c + '"' + (cls ? ' disabled' : '') + '>' + c.toUpperCase() + '</button>';
        }).join('') + '</div>';
      } else {
        h += '<div class="pbanner ' + (st.phase === 'won' ? 'ok' : 'no') + '">' + esc(st.phase === 'won' ? (S.win || 'SAVED!') : (S.lose || 'MELTED!')) + ' ' + esc(w.word) + '</div>' +
          (S.after ? '<p class="pnote">' + esc(S.after) + '</p>' : '');
      }
      body.innerHTML = h;
      body.querySelectorAll('.smp-key').forEach(function (b) { b.onclick = function () { guess(b.getAttribute('data-c')); }; });
      ctx.actions(end ? [{ label: 'Next word', on: newWord }] : [{ label: 'Show the word', alt: true, on: function () { st.phase = 'lost'; ctx.score(false); render(); } }]);
    }
    return { mount: function (b, c) { body = b; ctx = c; newWord(); }, unmount: function () { body = ctx = st = null; } };
  })();

  /* ======================= LETTER RACE ======================= */
  // A letter and the topics: type one word for each that starts with the letter, against the clock. Check: unit words
  // count (green); other words with the right letter are "maybe" (ask your teacher); the unit examples show.
  P.games.letters = (function () {
    var body, ctx, st, deck = WU.kit.deck(), bar = null, E = function () { return WU.engines.letters; };
    function pool() { return WU.list('letters', 'cats', ctx.level).filter(E().ok); }
    function newRound() {
      var cs = WU.kit.drawN(deck, pool(), E().nCats(ctx.S)); if (!cs.length) { ctx.empty(); return; }
      st = { cs: cs, letter: E().chooseLetter(cs, st && st.letter), typed: cs.map(function () { return ''; }), done: false };
      render();
      var sec = Math.max(0, +ctx.S.writeSec || 0);
      bar = P.bar(body.querySelector('.lrp-bar'));
      bar.start(sec, function () { if (st && !st.done) checkAll(); });
    }
    function verdict(c, typed) {
      var t = P.norm(typed), L = st.letter;
      if (!t) return 'none';
      if (E().bare(t).charAt(0) !== L) return 'no';
      return E().wordsOf(c).some(function (w) { return P.norm(w) === t || P.norm(E().bare(w)) === E().bare(t); }) ? 'ok' : 'maybe';
    }
    function checkAll() {
      if (bar) bar.stop();
      body.querySelectorAll('.lrp-in').forEach(function (inp, i) { st.typed[i] = inp.value; });
      st.done = true;
      st.cs.forEach(function (c, i) { ctx.score(verdict(c, st.typed[i]) === 'ok'); });
      WU.sound.ding(); render();
    }
    function render() {
      var S = ctx.S, h = '';
      h += '<div class="lrp-bar"></div><div class="lrp-head"><span class="pnote">' + esc(S.letterLabel || 'Words with') + '</span><b class="lrp-letter">' + esc(st.letter.toUpperCase()) + '</b></div>';
      if (!st.done) h += '<p class="pnote big">' + esc(S.task || '') + '</p>';
      st.cs.forEach(function (c, i) {
        h += '<div class="lrp-row"><span class="plabel">' + (i + 1) + '. ' + esc(c.cat) + '</span>';
        if (!st.done) h += '<input class="pinput lrp-in" data-i="' + i + '" type="text" autocomplete="off" autocapitalize="none" spellcheck="false" value="' + esc(st.typed[i]) + '">';
        else {
          var v = verdict(c, st.typed[i]), ex = E().examples(c, st.letter);
          h += '<div class="lrp-res ' + v + '">' + (st.typed[i] ? esc(st.typed[i]) : '—') + ' <i>' + (v === 'ok' ? '✓' : v === 'maybe' ? '? ask your teacher' : v === 'no' ? '✗' : '') + '</i></div>' +
            '<p class="pnote" style="text-align:left">' + (ex.length ? esc(ex.slice(0, 6).join(', ')) : esc(S.none || '')) + '</p>';
        }
        h += '</div>';
      });
      body.innerHTML = h;
      body.querySelectorAll('.lrp-in').forEach(function (inp) { inp.oninput = function () { st.typed[+inp.getAttribute('data-i')] = inp.value; }; });
      ctx.actions(st.done ? [{ label: 'New round', on: newRound }] : [{ label: 'Check', on: checkAll }]);
    }
    return { mount: function (b, c) { body = b; ctx = c; st = null; newRound(); }, unmount: function () { if (bar) bar.stop(); body = ctx = st = bar = null; } };
  })();

  /* ======================= RUNNING DICTATION ======================= */
  // Solo: peek at a line (it shows for a few seconds), then type it from memory. The phone marks each word.
  P.games.dictation = (function () {
    var body, ctx, st, deck = WU.kit.deck(), timer = null, E = function () { return WU.engines.dictation; };
    function pool() { return WU.list('dictation', 'texts', ctx.level).filter(E().ok); }
    function stop() { if (timer) clearTimeout(timer); timer = null; }
    function newText() {
      stop(); var t = deck(pool()); if (!t) { ctx.empty(); return; }
      st = { t: t, ls: E().linesOf(t), i: 0, peeking: false, peeks: 0, typed: '', done: false, res: null }; render();
    }
    function peek() {
      st.peeking = true; st.peeks++; render();
      stop(); timer = setTimeout(function () { if (st) { st.peeking = false; render(); } }, E().peekSec(ctx.S) * 1000);
    }
    function words(s) { return P.norm(s).split(' ').filter(Boolean); }
    function check() {
      var inp = body.querySelector('.pinput'); st.typed = inp ? inp.value : st.typed;
      var want = words(st.ls[st.i].text), got = words(st.typed);
      st.res = want.map(function (w, k) { return { w: w, ok: got[k] === w }; });
      var good = st.res.every(function (r) { return r.ok; }) && got.length === want.length;
      ctx.score(good); if (good) WU.sound.ding(); else WU.sound.beep(300);
      st.done = true; stop(); st.peeking = false; render();
    }
    function nextLine() {
      if (st.i + 1 >= st.ls.length) { newText(); return; }
      st.i++; st.typed = ''; st.done = false; st.res = null; st.peeks = 0; render();
    }
    function render() {
      var S = ctx.S, t = st.t, ln = st.ls[st.i], h = '';
      h += '<div class="prow">' + (t.unit && S.unitShow ? '<span class="ptag" style="background:#33c24d">' + esc(t.unit) + '</span>' : '') +
        '<span class="ptag" style="background:#0d0d0d;color:#fff">' + (st.i + 1) + ' / ' + st.ls.length + '</span></div>';
      if (t.title) h += '<div class="pbig">' + esc(t.title) + '</div>';
      h += '<div class="pcard2 rdp-line">' + (st.peeking || st.done ? '<b>' + esc(ln.text) + '</b>' : '<span class="rdp-cover">' + esc(S.hidden || 'HIDDEN') + '</span>') + '</div>';
      if (st.done) {
        h += '<div class="rdp-res">' + st.res.map(function (r) { return '<span class="' + (r.ok ? 'ok' : 'no') + '">' + esc(r.w) + '</span>'; }).join(' ') + '</div>' +
          '<p class="pnote">' + esc(st.typed || '—') + '</p>';
      } else if (!st.peeking) {
        h += '<input class="pinput big" type="text" autocomplete="off" autocapitalize="sentences" spellcheck="false" placeholder="Type the line from memory" value="' + esc(st.typed) + '">';
      }
      body.innerHTML = h;
      var inp = body.querySelector('.pinput'); if (inp) inp.oninput = function () { st.typed = inp.value; };
      var acts = [];
      if (st.done) acts.push({ label: st.i + 1 >= st.ls.length ? 'Next text' : 'Next line', on: nextLine });
      else if (!st.peeking) {
        if (st.peeks < E().nPeeks(ctx.S)) acts.push({ label: (S.peekLabel || 'PEEK') + ' (' + (E().nPeeks(ctx.S) - st.peeks) + ')', alt: st.peeks > 0, on: peek });
        if (st.peeks > 0) acts.push({ label: 'Check', on: check });
      }
      ctx.actions(acts);
    }
    return { mount: function (b, c) { body = b; ctx = c; newText(); }, unmount: function () { stop(); body = ctx = st = null; } };
  })();
})();
