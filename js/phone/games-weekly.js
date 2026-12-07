/* Warm Up on a phone: Story Shuffle, Lost Vowels, Mistake Detective, Clue by Clue, Quick Read, Odd One Out, Question Maker, Sort It! and Match Up (weekly games, see js/phone/shell.js).
   Content and screen texts come from the board games through the edit layer (WU.list), so teacher edits show here too. */
(function () {
  'use strict';
  var WU = window.WU, P = WU.phone, esc = WU.esc;

  /* ======================= STORY SHUFFLE ======================= */
  // The lines come shuffled. Tap them in the right order; Check marks each place right or wrong, then the question.
  P.games.shuffle = (function () {
    var body, ctx, st, deck = WU.kit.deck(), LET = 'ABCDEF';
    function linesOf(t) {
      var o = []; for (var k = 1; k <= 6; k++) { var s = String(t['l' + k] || '').trim(); if (s) o.push({ text: s, i: o.length }); }
      return o;
    }
    function pool() { return WU.list('shuffle', 'texts', ctx.level).filter(function (t) { return linesOf(t).length >= 3; }); }
    function mix(n) {
      var base = [], p, tries = 0; for (var j = 0; j < n; j++) base.push(j);
      do { p = WU.shuffle(base.slice()); tries++; } while (tries < 40 && p.join() === base.join());
      return p;
    }
    function newText() {
      var t = deck(pool()); if (!t) { ctx.empty(); return; }
      var ls = linesOf(t);
      st = { t: t, ls: ls, perm: mix(ls.length), picked: [], phase: 'pick' }; render();
    }
    function render() {
      var S = ctx.S, t = st.t, n = st.ls.length, h = '';
      h += '<div class="prow">' + (t.unit && S.unitShow ? '<span class="ptag" style="background:#3d6bff;color:#fff">' + esc(t.unit) + '</span>' : '') + '</div>';
      if (t.title) h += '<div class="pbig">' + esc(t.title) + '</div>';
      if (st.phase === 'pick') {
        h += '<p class="pnote">Tap the lines in the right order.</p><div class="shp-list">';
        st.perm.forEach(function (li, pos) {
          var k = st.picked.indexOf(li);
          h += '<button class="shp-line' + (k >= 0 ? ' on' : '') + '" data-li="' + li + '"><b>' + (k >= 0 ? k + 1 : LET.charAt(pos)) + '</b><span>' + esc(st.ls[li].text) + '</span></button>';
        });
        h += '</div>';
      } else {
        var ok = 0;
        h += '<div class="shp-list">';
        st.picked.forEach(function (li, k) {
          var right = li === k; if (right) ok++;
          h += '<div class="shp-line ' + (right ? 'ok' : 'no') + '"><b>' + (k + 1) + '</b><span>' + esc(st.ls[li].text) + (right ? '' : '<em>Line ' + (k + 1) + ': ' + esc(st.ls[k].text) + '</em>') + '</span></div>';
        });
        h += '</div><div class="pbanner ' + (ok === n ? 'ok' : 'no') + '">' + (ok === n ? 'PERFECT ORDER!' : ok + ' of ' + n + ' lines in the right place') + '</div>';
        if (t.q) h += '<div class="pcard2"><div><div class="plabel">' + esc(S.qLabel || 'QUESTION') + '</div><div class="pnote big" style="text-align:left">' + esc(t.q) + '</div>' +
          (st.showA && t.a ? '<p class="pnote" style="text-align:left;margin-top:8px">' + esc(t.a) + '</p>' : '') + '</div></div>';
      }
      body.innerHTML = h;
      body.querySelectorAll('button.shp-line').forEach(function (b) {
        b.onclick = function () {
          var li = +b.getAttribute('data-li'), k = st.picked.indexOf(li);
          if (k >= 0) st.picked.splice(k, 1); else st.picked.push(li);
          WU.sound.pop(); render();
        };
      });
      var acts;
      if (st.phase === 'pick') acts = [{ label: 'Start again', alt: true, small: true, disabled: !st.picked.length, on: function () { st.picked = []; render(); } },
        { label: 'Check', disabled: st.picked.length < n, on: function () {
          var all = st.picked.every(function (li, k) { return li === k; });
          st.phase = 'check'; ctx.score(all); render(); if (all) WU.sound.ding(); else WU.sound.beep(300);
        } }];
      else acts = (t.q && t.a && !st.showA ? [{ label: 'Answer', alt: true, small: true, on: function () { st.showA = true; render(); } }] : []).concat([{ label: 'Next text', on: newText }]);
      ctx.actions(acts);
    }
    return { mount: function (b, c) { body = b; ctx = c; newText(); }, unmount: function () { body = ctx = st = null; } };
  })();

  /* ======================= LOST VOWELS ======================= */
  // One word at a time: the word without its vowels (and its clue / picture). Type the whole word, Check.
  P.games.vowels = (function () {
    var body, ctx, st, deck = WU.kit.deck(), VOW = /[aeiou]/i;
    function pool() { return WU.list('vowels', 'words', ctx.level).filter(function (x) { return x.word && VOW.test(x.word) && /[^aeiou\s]/i.test(x.word); }); }
    function skeleton(w, back) {
      return String(w).split(/\s+/).filter(Boolean).map(function (part) {
        return '<span style="white-space:nowrap">' + part.split('').map(function (c) {
          if (VOW.test(c)) return back ? '<span class="lvp-v">' + esc(c) + '</span>' : '<span class="lvp-gap"></span>';
          return esc(c);
        }).join('') + '</span>';
      }).join(' ');
    }
    function newWord() {
      var w = deck(pool()); if (!w) { ctx.empty(); return; }
      st = { w: w, typed: '', phase: 'write' }; render();
    }
    function render() {
      var S = ctx.S, w = st.w, h = '', back = st.phase === 'check';
      h += '<div class="pcard2' + (back && st.ok ? ' lit' : '') + '">' + (S.pics && w.pic ? '<div class="ppic">' + WU.pic(w.pic) + '</div>' : '') +
        '<div><div class="lvp-word">' + skeleton(w.word, back) + '</div>' + (S.clues && w.clue ? '<p class="pnote" style="text-align:left">' + esc(w.clue) + '</p>' : '') + '</div></div>';
      if (!back) h += '<p class="pnote big">' + 'Put the vowels back. Type the whole word.' + '</p>' +
        '<input class="pinput big" type="text" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="Type the whole word" value="' + esc(st.typed) + '">';
      else h += '<div class="pbanner ' + (st.ok ? 'ok' : 'no') + '">' + (st.ok ? 'PERFECT SPELLING!' : 'Not quite. You wrote: ' + esc(st.typed || '...')) + '</div>';
      body.innerHTML = h;
      var inp = body.querySelector('input');
      function check() {
        st.ok = P.norm(st.typed) === P.norm(w.word); st.phase = 'check'; ctx.score(st.ok); render();
        if (st.ok) WU.sound.ding(); else WU.sound.beep(300);
      }
      if (inp) {
        inp.oninput = function () { st.typed = inp.value; };
        inp.onkeydown = function (e) { if (e.key === 'Enter') { e.preventDefault(); st.typed = inp.value; check(); } };
        setTimeout(function () { inp.focus(); }, 50);
      }
      ctx.actions(back ? [{ label: 'Next word', on: newWord }] : [{ label: 'Skip', alt: true, small: true, on: function () { st.typed = ''; check(); } }, { label: 'Check', on: check }]);
    }
    return { mount: function (b, c) { body = b; ctx = c; newWord(); }, unmount: function () { body = ctx = st = null; } };
  })();
  /* ======================= MISTAKE DETECTIVE ======================= */
  // The text with its mistakes. Tap the lines that have a mistake (the number is given), Check: right lines,
  // wrong lines and missed ones, each mistake with its correction.
  P.games.detective = (function () {
    var body, ctx, st, deck = WU.kit.deck(), E = function () { return WU.engines.detective; };
    function pool() { return WU.list('detective', 'texts', ctx.level).filter(function (t) { var ls = E().linesOf(t); return ls.length >= 2 && E().mistakes(ls).length; }); }
    function newText() {
      var t = deck(pool()); if (!t) { ctx.empty(); return; }
      var ls = E().linesOf(t);
      st = { t: t, ls: ls, n: E().mistakes(ls).length, picked: [], phase: 'pick' }; render();
    }
    function render() {
      var S = ctx.S, t = st.t, h = '';
      h += '<div class="prow">' + (t.unit && S.unitShow ? '<span class="ptag" style="background:#ff3b3b;color:#fff">' + esc(t.unit) + '</span>' : '') + '</div>';
      if (t.title) h += '<div class="pbig">' + esc(t.title) + '</div>';
      if (st.phase === 'pick') {
        h += '<p class="pnote big">Find ' + st.n + ' mistake' + (st.n > 1 ? 's' : '') + '. Tap the lines with a mistake.</p><div class="shp-list">';
        st.ls.forEach(function (l) {
          var on = st.picked.indexOf(l.i) >= 0;
          h += '<button class="shp-line' + (on ? ' on' : '') + '" data-li="' + l.i + '"><b>' + (l.i + 1) + '</b><span>' + E().lineHtml(l, false) + '</span></button>';
        });
        h += '</div>';
      } else {
        var ok = 0;
        h += '<div class="shp-list mdp">';
        st.ls.forEach(function (l) {
          var on = st.picked.indexOf(l.i) >= 0, has = l.fixes.length > 0, cls = '';
          if (on && has) { cls = 'ok'; ok++; } else if (on || has) cls = 'no';
          h += '<div class="shp-line ' + cls + '"><b>' + (l.i + 1) + '</b><span>' + E().lineHtml(l, has) +
            (on && !has ? '<em>No mistake in this line.</em>' : '') + (!on && has ? '<em>You missed this one.</em>' : '') + '</span></div>';
        });
        var perfect = ok === st.n && st.picked.length === st.n;
        h += '</div><div class="pbanner ' + (perfect ? 'ok' : 'no') + '">' + (perfect ? 'CASE CLOSED! ALL FOUND!' : ok + ' of ' + st.n + ' mistakes found') + '</div>' +
          '<p class="pnote">Now write the right text in your notebook.</p>';
      }
      body.innerHTML = h;
      body.querySelectorAll('button.shp-line').forEach(function (b) {
        b.onclick = function () {
          var li = +b.getAttribute('data-li'), k = st.picked.indexOf(li);
          if (k >= 0) st.picked.splice(k, 1); else if (st.picked.length < st.n) st.picked.push(li); else { P.toast('Only ' + st.n + '! Tap a line again to take it back.'); return; }
          WU.sound.pop(); render();
        };
      });
      var acts;
      if (st.phase === 'pick') acts = [{ label: 'Check', disabled: st.picked.length < st.n, on: function () {
        var all = st.picked.every(function (li) { return st.ls[li].fixes.length; });
        st.phase = 'check'; ctx.score(all); render(); if (all) WU.sound.ding(); else WU.sound.beep(300);
      } }];
      else acts = [{ label: 'Next text', on: newText }];
      ctx.actions(acts);
    }
    return { mount: function (b, c) { body = b; ctx = c; newText(); }, unmount: function () { body = ctx = st = null; } };
  })();

  /* ======================= CLUE BY CLUE ======================= */
  // The clues come one by one. Type the word: right = the points still on the card; wrong = the next clue.
  P.games.clues = (function () {
    var body, ctx, st, deck = WU.kit.deck(), E = function () { return WU.engines.clues; };
    function pool() { return WU.list('clues', 'cards', ctx.level).filter(function (c) { return c.word && E().cluesOf(c).length >= 2; }); }
    function bare(s) { return P.norm(s).replace(/^(a|an|the) /, ''); }
    function newCard() {
      var c = deck(pool()); if (!c) { ctx.empty(); return; }
      st = { c: c, cs: E().cluesOf(c), k: 1, typed: '', phase: 'guess', won: 0 }; render();
    }
    function render() {
      var S = ctx.S, c = st.c, n = st.cs.length, h = '', done = st.phase === 'done';
      var pts = done ? st.won : Math.max(1, n - st.k + 1);
      h += '<div class="prow">' + (c.unit && S.unitShow ? '<span class="ptag" style="background:#ffe600">' + esc(c.unit) + '</span>' : '') +
        '<span class="ptag" style="background:#0d0d0d;color:#ffe600">' + pts + ' ' + esc(S.pts || 'POINTS') + '</span></div>';
      h += '<div class="shp-list">';
      st.cs.forEach(function (cl, ix) {
        if (!done && ix >= st.k) return;
        h += '<div class="shp-line' + (!done && ix === st.k - 1 ? ' on' : '') + '"><b>' + (ix + 1) + '</b><span>' + esc(cl.text) + '</span></div>';
      });
      h += '</div>';
      if (!done) h += '<p class="pnote big">' + esc(S.task || 'What is it?') + '</p>' +
        '<input class="pinput big" type="text" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="Type the word" value="' + esc(st.typed) + '">';
      else h += '<div class="pcard2 lit">' + (S.pics && c.pic && WU.PICS[c.pic] ? '<div class="ppic">' + WU.pic(c.pic) + '</div>' : '') +
        '<div class="pbig">' + esc(c.word) + '</div></div>' +
        '<div class="pbanner ' + (st.won ? 'ok' : 'no') + '">' + (st.won ? esc(S.got || 'GOT IT!') + ' +' + st.won : esc(S.nobody || 'The answer is...') + (st.typed ? ' You wrote: ' + esc(st.typed) : '')) + '</div>';
      body.innerHTML = h;
      var inp = body.querySelector('input');
      function more() {
        if (st.k < n) { st.k++; WU.sound.pop(); render(); } else { st.phase = 'done'; ctx.score(false); WU.sound.beep(300); render(); }
      }
      function check() {
        if (!P.norm(st.typed)) { more(); return; }
        if (bare(st.typed) === bare(c.word)) { st.won = Math.max(1, n - st.k + 1); st.phase = 'done'; ctx.score(true); WU.sound.ding(); render(); }
        else { P.toast('Not yet! Here is another clue.'); st.typed = ''; more(); }
      }
      if (inp) {
        inp.oninput = function () { st.typed = inp.value; };
        inp.onkeydown = function (e) { if (e.key === 'Enter') { e.preventDefault(); st.typed = inp.value; check(); } };
        setTimeout(function () { inp.focus(); }, 50);
      }
      ctx.actions(done ? [{ label: 'Next word', on: newCard }] : [{ label: st.k < n ? 'Next clue' : 'Show it', alt: true, small: true, on: function () { st.typed = ''; more(); } }, { label: 'Check', on: check }]);
    }
    return { mount: function (b, c) { body = b; ctx = c; newCard(); }, unmount: function () { body = ctx = st = null; } };
  })();

  /* ======================= QUICK READ ======================= */
  // Read the text (it hides when you tap "I've read it" or the time runs out), then answer each statement:
  // TRUE / FALSE / NOT GIVEN. The phone shows the right answer and the proof from the text.
  P.games.quickread = (function () {
    var body, ctx, st, deck = WU.kit.deck(), timer = null, E = function () { return WU.engines.quickread; };
    function ng() { return !!ctx.S.ngShow; }
    function pool() { return WU.list('quickread', 'texts', ctx.level).filter(function (t) { return String(t.text || '').trim() && E().stmtsOf(t, ng()).length >= 2; }); }
    function stop() { if (timer) clearTimeout(timer); timer = null; }
    function label(a) { var S = ctx.S; return a === 'F' ? (S.fLabel || 'FALSE') : a === 'NG' ? (S.nLabel || 'NOT GIVEN') : (S.tLabel || 'TRUE'); }
    function newText() {
      stop();
      var t = deck(pool()); if (!t) { ctx.empty(); return; }
      st = { t: t, ss: E().stmtsOf(t, ng()), k: 0, pick: null, phase: 'read' }; render();
      var sec = Math.max(0, Math.min(300, +ctx.S.readSec || 0));
      if (sec) timer = setTimeout(function () { if (st && st.phase === 'read') { WU.sound.beep(300); hide(); } }, sec * 1000);
    }
    function hide() { stop(); st.phase = 'q'; render(); }
    function render() {
      var S = ctx.S, t = st.t, h = '';
      h += '<div class="prow">' + (t.unit && S.unitShow ? '<span class="ptag" style="background:#00e5c7">' + esc(t.unit) + '</span>' : '') +
        (st.phase === 'q' ? '<span class="ptag" style="background:#0d0d0d;color:#ffe600">' + (st.k + 1) + ' / ' + st.ss.length + '</span>' : '') + '</div>';
      if (t.title) h += '<div class="pbig">' + esc(t.title) + '</div>';
      if (st.phase === 'read' || st.phase === 'done') {
        h += '<div class="pcard2' + (st.phase === 'done' ? ' lit' : '') + '" style="text-align:left;font-size:19px;line-height:1.4;font-weight:600">' + esc(t.text) + '</div>';
        h += '<p class="pnote big">' + esc(st.phase === 'read' ? (S.read || 'Read it fast! It will vanish.') : (S.done || 'Read it again. Were you right?')) + '</p>';
      } else {
        var c = st.ss[st.k];
        h += '<p class="pnote">' + esc(S.gone || 'The text is gone! True or false?') + '</p>';
        h += '<div class="pcard2" style="font-size:22px;font-weight:800;line-height:1.25">' + esc(c.s) + '</div>';
        if (st.pick) {
          var ok = st.pick === c.a;
          h += '<div class="pbanner ' + (ok ? 'ok' : 'no') + '">' + (ok ? 'Right! ' : 'Not quite. ') + esc(label(c.a)) + '</div>';
          if (c.e) h += '<p class="pnote" style="text-align:left"><b>' + esc(S.proof || 'The text says:') + '</b> <i>' + esc(c.e) + '</i></p>';
        }
      }
      body.innerHTML = h;
      if (st.phase === 'read') ctx.actions([{ label: "I've read it", on: hide }]);
      else if (st.phase === 'done') ctx.actions([{ label: 'Next text', on: newText }]);
      else if (!st.pick) {
        var opts = [['T', label('T')], ['F', label('F')]]; if (ng()) opts.push(['NG', label('NG')]);
        ctx.actions(opts.map(function (o) { return { label: o[1], small: opts.length > 2, on: function () { st.pick = o[0]; var ok = o[0] === st.ss[st.k].a; ctx.score(ok); if (ok) WU.sound.ding(); else WU.sound.beep(300); render(); } }; }));
      } else ctx.actions([{ label: st.k < st.ss.length - 1 ? 'Next' : 'See the text', on: function () { if (st.k < st.ss.length - 1) { st.k++; st.pick = null; } else st.phase = 'done'; render(); } }]);
    }
    return { mount: function (b, c) { body = b; ctx = c; newText(); }, unmount: function () { stop(); body = ctx = st = null; } };
  })();

  /* ======================= ODD ONE OUT ======================= */
  // Four words: tap the one that does not belong. The phone shows the right one and why.
  P.games.oddone = (function () {
    var body, ctx, st, deck = WU.kit.deck(), COL = ['#ff4fc3', '#3d6bff', '#33c24d', '#ff9a1f'];
    function pool() { return WU.list('oddone', 'sets', ctx.level).filter(WU.engines.oddone.ok); }
    function newSet() { var s = deck(pool()); if (!s) { ctx.empty(); return; } st = { s: s, pick: 0 }; render(); }
    function render() {
      var S = ctx.S, s = st.s, odd = +s.odd, h = '';
      h += '<div class="prow">' + (s.unit && S.unitShow ? '<span class="ptag" style="background:#c6ff00">' + esc(s.unit) + '</span>' : '') + '</div>';
      h += '<p class="pnote big">' + esc(st.pick ? (S.whyLabel || 'WHY?') : (S.task || 'Which one does not belong?')) + '</p><div class="oop-grid">';
      for (var i = 1; i <= 4; i++) {
        var cls = st.pick ? (i === odd ? ' right' : i === st.pick ? ' wrong' : ' dim') : '';
        h += '<button class="oop-card' + cls + '" data-i="' + i + '" style="--c:' + COL[i - 1] + '"' + (st.pick ? ' disabled' : '') + '><b>' + i + '</b><span>' + esc(s['w' + i]) + '</span></button>';
      }
      h += '</div>';
      if (st.pick) h += '<div class="pbanner ' + (st.pick === odd ? 'ok' : 'no') + '">' + (st.pick === odd ? 'Right! ' : 'Not quite. ') + esc(s['w' + odd]) + '</div>' +
        (s.why ? '<p class="pnote" style="text-align:left">' + esc(s.why) + '</p>' : '') + (S.more ? '<p class="pnote">' + esc(S.more) + '</p>' : '');
      body.innerHTML = h;
      body.querySelectorAll('.oop-card[data-i]').forEach(function (b) {
        b.onclick = function () { if (st.pick) return; st.pick = +b.getAttribute('data-i'); var ok = st.pick === odd; ctx.score(ok); if (ok) WU.sound.ding(); else WU.sound.beep(300); render(); };
      });
      ctx.actions(st.pick ? [{ label: 'Next', on: newSet }] : []);
    }
    return { mount: function (b, c) { body = b; ctx = c; newSet(); }, unmount: function () { body = ctx = st = null; } };
  })();

  /* ======================= QUESTION MAKER ======================= */
  // The answer is shown; type the question. The phone checks it against the model questions
  // (capitals, punctuation and short forms like what's / what is do not count) and shows the model.
  P.games.qmaker = (function () {
    var body, ctx, st, deck = WU.kit.deck(), E = function () { return WU.engines.qmaker; };
    function full(s) {
      return ' ' + P.norm(s).replace(/\bcan't\b/g, 'can not').replace(/\bcannot\b/g, 'can not').replace(/\bwon't\b/g, 'will not')
        .replace(/n't\b/g, ' not').replace(/'s\b/g, ' is').replace(/'re\b/g, ' are').replace(/'ve\b/g, ' have').replace(/'m\b/g, ' am').replace(/'d\b/g, ' would')
        .replace(/'/g, '').replace(/\s+/g, ' ').trim() + ' ';
    }
    function pool() { return WU.list('qmaker', 'items', ctx.level).filter(E().ok); }
    function newItem() { var it = deck(pool()); if (!it) { ctx.empty(); return; } st = { it: it, typed: '', done: false, ok: false, hint: false }; render(); }
    function render() {
      var S = ctx.S, it = st.it, qs = E().qs(it), h = '';
      h += '<div class="prow">' + (it.unit && S.unitShow ? '<span class="ptag" style="background:#00e5c7">' + esc(it.unit) + '</span>' : '') +
        (it.focus && S.focusShow ? '<span class="ptag" style="background:#0d0d0d;color:#fff">' + esc(it.focus) + '</span>' : '') + '</div>';
      h += '<p class="pnote">' + esc(S.ansLabel || 'THE ANSWER') + '</p><div class="pcard2 qmp-ans">' + E().ansHtml(it.ans) + '</div>';
      if (!st.done) {
        h += '<p class="pnote big">' + esc(S.task || 'What is the question? Write it!') + '</p>' +
          '<input class="pinput big" type="text" autocomplete="off" autocapitalize="sentences" spellcheck="false" placeholder="Type the question" value="' + esc(st.typed) + '">' +
          (st.hint ? '<p class="pnote">' + esc(S.hint || 'It starts with:') + ' <b>' + esc(qs[0].split(/\s+/)[0]) + '...</b></p>' : '');
      } else {
        h += '<div class="pbanner ' + (st.ok ? 'ok' : 'no') + '">' + (st.ok ? 'Right!' : 'Compare with the model:') + '</div>' +
          (st.typed ? '<p class="pnote" style="text-align:left">You wrote: <i>' + esc(st.typed) + '</i></p>' : '') +
          '<p class="pnote">' + esc(S.qLabel || 'THE QUESTION') + '</p><div class="pcard2 lit" style="font-size:22px;font-weight:800">' + esc(qs[0]) + '</div>' +
          (qs.length > 1 ? '<p class="pnote" style="text-align:left">Also right: ' + qs.slice(1).map(esc).join(' · ') + '</p>' : '');
      }
      body.innerHTML = h;
      var inp = body.querySelector('input');
      function check() {
        if (!P.norm(st.typed)) { P.toast('Type your question first.'); return; }
        var mine = full(st.typed);
        st.ok = qs.some(function (q) { return full(q) === mine; }); st.done = true; ctx.score(st.ok);
        if (st.ok) WU.sound.ding(); else WU.sound.beep(300); render();
      }
      if (inp) {
        inp.oninput = function () { st.typed = inp.value; };
        inp.onkeydown = function (e) { if (e.key === 'Enter') { e.preventDefault(); st.typed = inp.value; check(); } };
        setTimeout(function () { inp.focus(); }, 50);
      }
      ctx.actions(st.done ? [{ label: 'Next', on: newItem }] : [{ label: st.hint ? 'Hint shown' : 'Hint', alt: true, small: true, disabled: st.hint, on: function () { st.hint = true; render(); } }, { label: 'Check', on: check }]);
    }
    return { mount: function (b, c) { body = b; ctx = c; newItem(); }, unmount: function () { body = ctx = st = null; } };
  })();

  /* ======================= SORT IT! ======================= */
  // One word at a time: tap its group. The phone says right or wrong; the round shows every word in its group.
  P.games.sortit = (function () {
    var body, ctx, st, deck = WU.kit.deck(), E = function () { return WU.engines.sortit; };
    function pool() { return WU.list('sortit', 'sets', ctx.level).filter(E().ok); }
    function newSet() { var s = deck(pool()); if (!s) { ctx.empty(); return; } st = { s: s, words: E().round(s, +ctx.S.perRound || 8), i: 0, pick: null, done: [] }; render(); }
    function render() {
      var S = ctx.S, s = st.s, n = st.words.length, h = '';
      h += '<div class="prow">' + (s.unit && S.unitShow ? '<span class="ptag" style="background:#ff4fc3">' + esc(s.unit) + '</span>' : '') +
        '<span class="ptag" style="background:#0d0d0d;color:#ffe600">' + Math.min(st.i + 1, n) + ' / ' + n + '</span></div>';
      if (st.i < n) {
        var w = st.words[st.i];
        h += '<p class="pnote big">' + esc(S.task || 'Left or right?') + '</p><div class="pcard2 lit" style="font-size:28px;font-weight:800">' + esc(w.w) + '</div>';
        if (st.pick) h += '<div class="pbanner ' + (st.pick === w.side ? 'ok' : 'no') + '">' + (st.pick === w.side ? 'Right! ' : 'Not quite: ') + esc(w.side === 'L' ? s.left : s.right) + '</div>';
      } else {
        h += '<p class="pnote big">' + esc(S.done || 'All sorted!') + '</p>';
        [['L', s.left], ['R', s.right]].forEach(function (g) {
          h += '<div class="pcard2" style="text-align:left"><b>' + esc(g[1]) + '</b><br>' + st.words.filter(function (x) { return x.side === g[0]; }).map(function (x) { return esc(x.w); }).join(' · ') + '</div>';
        });
      }
      body.innerHTML = h;
      if (st.i >= n) { ctx.actions([{ label: 'Next set', on: newSet }]); return; }
      if (st.pick) { ctx.actions([{ label: 'Next', on: function () { st.i++; st.pick = null; render(); } }]); return; }
      ctx.actions([['L', '◀ ' + s.left], ['R', s.right + ' ▶']].map(function (o) {
        return { label: o[1], small: true, on: function () { st.pick = o[0]; var ok = o[0] === st.words[st.i].side; ctx.score(ok); if (ok) WU.sound.ding(); else WU.sound.beep(300); render(); } };
      }));
    }
    return { mount: function (b, c) { body = b; ctx = c; newSet(); }, unmount: function () { body = ctx = st = null; } };
  })();

  /* ======================= MATCH UP ======================= */
  // For each beginning, tap its ending (A-E). Right = a point; wrong = the phone shows the right one.
  P.games.matchup = (function () {
    var body, ctx, st, deck = WU.kit.deck(), E = function () { return WU.engines.matchup; }, LET = 'ABCDE';
    function pool() { return WU.list('matchup', 'sets', ctx.level).filter(E().ok); }
    function newSet() { var s = deck(pool()); if (!s) { ctx.empty(); return; } var ps = E().pairsOf(s); st = { s: s, ps: ps, perm: E().mix(ps.length), i: 0, pick: null }; render(); }
    function render() {
      var S = ctx.S, s = st.s, ps = st.ps, n = ps.length, h = '';
      h += '<div class="prow">' + (s.unit && S.unitShow ? '<span class="ptag" style="background:#ffe600">' + esc(s.unit) + '</span>' : '') +
        '<span class="ptag" style="background:#0d0d0d;color:#ffe600">' + Math.min(st.i + 1, n) + ' / ' + n + '</span></div>';
      if (s.title) h += '<div class="pbig">' + esc(s.title) + '</div>';
      if (st.i < n) {
        h += '<div class="pcard2 lit" style="font-size:22px;font-weight:800;text-align:left">' + (st.i + 1) + '. ' + esc(ps[st.i].b) + ' ...</div><div class="mup-list">';
        st.perm.forEach(function (pi, r) {
          var cls = st.pick != null ? (pi === st.i ? ' right' : r === st.pick ? ' wrong' : ' dim') : '';
          h += '<button class="mup-e' + cls + '" data-r="' + r + '"' + (st.pick != null ? ' disabled' : '') + '><b>' + LET.charAt(r) + '</b><span>' + esc(ps[pi].e) + '</span></button>';
        });
        h += '</div>';
      } else {
        h += '<p class="pnote big">' + esc(S.done || 'Check your answers!') + '</p>' + ps.map(function (p, i) { return '<div class="pcard2" style="text-align:left;font-size:18px"><b>' + (i + 1) + LET.charAt(st.perm.indexOf(i)) + '</b> ' + esc(p.b + ' ' + p.e) + '</div>'; }).join('');
      }
      body.innerHTML = h;
      body.querySelectorAll('.mup-e[data-r]').forEach(function (b) {
        b.onclick = function () { if (st.pick != null) return; st.pick = +b.getAttribute('data-r'); var ok = st.perm[st.pick] === st.i; ctx.score(ok); if (ok) WU.sound.ding(); else WU.sound.beep(300); render(); };
      });
      if (st.i >= n) ctx.actions([{ label: 'Next set', on: newSet }]);
      else ctx.actions(st.pick != null ? [{ label: st.i < n - 1 ? 'Next' : 'See all', on: function () { st.i++; st.pick = null; render(); } }] : []);
    }
    return { mount: function (b, c) { body = b; ctx = c; newSet(); }, unmount: function () { body = ctx = st = null; } };
  })();
})();
