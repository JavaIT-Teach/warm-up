/* Warm Up on a phone: Adjective Fit (see js/games/adjfit.js). A noun and four adjectives: tap every adjective that fits, then Check.
   Right = exactly the ones that fit. The phone shows which fit, which don't, and the example. Topic chips filter the nouns.
   Content and screen texts come from the board game through the edit layer (WU.list), so teacher edits show here too. */
(function () {
  'use strict';
  var WU = window.WU, P = WU.phone, esc = WU.esc;

  P.games.adjfit = (function () {
    var body, ctx, st, topic = '', deck = WU.kit.deck(), COL = ['#ff4fc3', '#3d6bff', '#33c24d', '#ff9a1f'], E = function () { return WU.engines.adjfit; };
    function all() { return WU.list('adjfit', 'items', ctx.level).filter(E().ok); }
    function pool() {
      var a = all();
      if (topic && E().topics(a).indexOf(topic) < 0) topic = '';
      return topic ? a.filter(function (s) { return s.topic === topic; }) : a;
    }
    function newItem() { var s = deck(pool()); if (!s) { ctx.empty(); return; } st = { s: s, picks: [], done: false }; render(); }
    function render() {
      var S = ctx.S, s = st.s, g = E().goods(s), ts = E().topics(all()), h = '';
      if (S.topicShow && ts.length > 1) {
        h += '<div class="afp-topics">' + [''].concat(ts).map(function (t) {
          return '<button class="wpchip' + (t === topic ? ' on' : '') + '" data-t="' + esc(t) + '">' + esc(t || S.allTopics || 'All topics') + '</button>';
        }).join('') + '</div>';
      }
      if (!st.done) h += '<p class="pnote big">' + esc(S.task || 'Which adjectives go with this word?') + '</p>';
      h += '<div class="afp-noun">___ <b>' + esc(s.noun) + '</b></div><div class="oop-grid">';
      for (var i = 1; i <= 4; i++) {
        var fit = g.indexOf(i) >= 0, picked = st.picks.indexOf(i) >= 0, cls = '';
        if (!st.done) cls = picked ? ' pick' : '';
        else cls = fit ? (picked ? ' right' : ' miss') : (picked ? ' wrong cross' : ' dim cross');
        h += '<button class="oop-card' + cls + '" data-i="' + i + '" style="--c:' + COL[i - 1] + '"' + (st.done ? ' disabled' : '') + '><b>' + (st.done ? (fit ? '✓' : '✗') : i) + '</b><span>' + esc(s['a' + i]) + '</span></button>';
      }
      h += '</div>';
      if (st.done) {
        var right = sameSet(st.picks, g);
        h += '<div class="pbanner ' + (right ? 'ok' : 'no') + '">' + (right ? 'Right! ' : 'Not quite. ') + esc(S.fitLabel || 'FITS') + ': ' + esc(g.map(function (i) { return s['a' + i]; }).join(', ')) + '</div>' +
          (s.ex ? '<p class="pnote" style="text-align:left"><b>' + esc(S.exLabel || 'EXAMPLE') + ':</b> ' + esc(s.ex) + '</p>' : '') + (S.more ? '<p class="pnote">' + esc(S.more) + '</p>' : '');
      }
      body.innerHTML = h;
      body.querySelectorAll('.oop-card[data-i]').forEach(function (b) {
        b.onclick = function () {
          if (st.done) return;
          var n = +b.getAttribute('data-i'), k = st.picks.indexOf(n);
          if (k >= 0) st.picks.splice(k, 1); else st.picks.push(n);
          WU.sound.pop(); render();
        };
      });
      body.querySelectorAll('[data-t]').forEach(function (b) {
        b.onclick = function () { var t = b.getAttribute('data-t'); if (t === topic) return; topic = t; newItem(); };
      });
      if (st.done) ctx.actions([{ label: 'Next', on: newItem }]);
      else ctx.actions([{ label: 'Check', on: check, disabled: !st.picks.length }, { label: 'Skip', alt: true, small: true, on: newItem }]);
    }
    function sameSet(a, b) { return a.length === b.length && a.every(function (x) { return b.indexOf(x) >= 0; }); }
    function check() {
      if (!st.picks.length) return;
      st.done = true;
      var ok = sameSet(st.picks, E().goods(st.s));
      ctx.score(ok); if (ok) WU.sound.ding(); else WU.sound.beep(300);
      render();
    }
    return { mount: function (b, c) { body = b; ctx = c; newItem(); }, unmount: function () { body = ctx = st = null; } };
  })();
})();
