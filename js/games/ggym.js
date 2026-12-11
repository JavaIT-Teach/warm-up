/* Warm Up: GRAMMAR GYM (grammar game G12, all levels). One game for the small grammar points.
   The teacher picks the topics to train (one, several or all): a / an / the, at / on / in (time, place),
   for / since / by / until, -ing or not, this / that / these / those, sticky prepositions, irregular verbs
   (past simple, past participle), phrasal verbs (where does "it" go?), question → answer tense (read the tense in the question,
   answer in the same tense; its own list ggym:qtense, content/qtense.js).
   Every round: a sentence and 2 to 5 answer cards. Everyone thinks, 3, 2, 1... SHOW! fingers (1 = card 1...).
   Space reveals: the right card lights up, the gap fills, the rule (WHY?), a student says it.
   Content: no lists of its own. It reads the other grammar games' lists through WU.list (content/articles.js, pinit.js,
   nowing.js, nearfar.js, sticky.js, volcano.js, phrasal.js), so teacher edits and the per-group rotation log (WU.shown)
   are shared with those games. Topics with fewer than 3 items at a level are grey.
   Keys: Space countdown / reveal / next, M topics, 1-9 and 0 (topic screen) switch a topic, A all / none,
   Q (topic screen) the 11th topic, N other sentence, P other student, 1-4 team points (in a round). Phone: js/phone/games-more.js uses WU.engines.ggym. */
(function () {
  'use strict';
  var WU = window.WU, kit = WU.kit, gram = WU.gram;

  var scr = kit.screen({
    game: 'ggym', title: 'Grammar Gym', content: function () { return WU.content.ggymScreen; },
    fields: [
      { type: 'head', label: 'Topic screen' },
      { k: 'tag', label: 'Tag at the top (empty = hide)', type: 'text', max: 24 },
      { k: 'pickTitle', label: 'Title', type: 'text', max: 50 }, { k: 'pickNote', label: 'Line under it', type: 'text', max: 90 },
      { k: 'notHere', label: 'Label on a grey topic', type: 'text', max: 30 }, { k: 'mixed', label: 'Pill when several topics are on', type: 'text', max: 16 },
      { type: 'head', label: 'Topic names' },
      { k: 'tArt', label: 'Articles', type: 'text', max: 40 }, { k: 'tTime', label: 'Prepositions of time', type: 'text', max: 40 },
      { k: 'tPlace', label: 'Prepositions of place', type: 'text', max: 40 }, { k: 'tTime2', label: 'for / since / during / by / until', type: 'text', max: 40 },
      { k: 'tNow', label: 'Present continuous / simple', type: 'text', max: 40 }, { k: 'tNear', label: 'this / that / these / those', type: 'text', max: 40 },
      { k: 'tSticky', label: 'Dependent prepositions', type: 'text', max: 40 }, { k: 'tPast', label: 'Irregular verbs: past simple', type: 'text', max: 40 },
      { k: 'tPP', label: 'Irregular verbs: past participle', type: 'text', max: 40 }, { k: 'tSplit', label: 'Phrasal verbs: separable', type: 'text', max: 40 },
      { k: 'tQt', label: 'Question → answer tense', type: 'text', max: 40 },
      { type: 'head', label: 'In a round' },
      { k: 'rule', label: 'Rule line', type: 'text', max: 90 }, { k: 'ruleShow', label: 'Rule line', type: 'bool' },
      { k: 'count', label: 'Countdown before SHOW (seconds, 0 = none)', type: 'num', min: 0, max: 10 },
      { k: 'show', label: 'Show signal', type: 'text', max: 16 },
      { k: 'none', label: 'Card for "no article"', type: 'text', max: 16 },
      { k: 'oNow', label: 'Card: now', type: 'text', max: 24 }, { k: 'oAlw', label: 'Card: always', type: 'text', max: 24 },
      { k: 'pastAsk', label: 'Verbs: past simple label', type: 'text', max: 24 }, { k: 'ppAsk', label: 'Verbs: past participle label', type: 'text', max: 24 },
      { k: 'splitAsk', label: 'Phrasal verbs: question', type: 'text', max: 40 },
      { k: 'splitYes', label: 'Phrasal verbs: rule when it splits', type: 'text', max: 80 }, { k: 'splitNo', label: 'Phrasal verbs: rule when it does not', type: 'text', max: 80 },
      { k: 'qtAsk', label: 'Question → answer tense: line above the question', type: 'text', max: 50 },
      { k: 'oneFrame', label: 'this / that sentence ({w} = the thing)', type: 'text', max: 40 }, { k: 'manyFrame', label: 'these / those sentence ({w} = the things)', type: 'text', max: 40 },
      { k: 'nearOne', label: 'Rule: this', type: 'text', max: 40 }, { k: 'farOne', label: 'Rule: that', type: 'text', max: 40 },
      { k: 'nearMany', label: 'Rule: these', type: 'text', max: 40 }, { k: 'farMany', label: 'Rule: those', type: 'text', max: 40 },
      { k: 'me', label: 'Label on the person (this / that pictures)', type: 'text', max: 8 },
      { type: 'head', label: 'After the reveal' },
      { k: 'whyLabel', label: 'Label in front of the rule', type: 'text', max: 12 }, { k: 'whyShow', label: 'The rule (WHY?)', type: 'bool' },
      { k: 'say', label: 'Picked student ({name})', type: 'text', max: 50 }
    ]
  });

  WU.registerList('ggym', 'qtense', {
    gameTitle: 'Grammar Gym', label: 'Question → answer tense',
    defaults: function (l) { return WU.content.qtense[l].items; },
    norm: function (r) { return { q: r.q || '', clue: r.clue || '', answer: r.answer || '', wrong: r.wrong || '', tense: r.tense || '', why: r.why || '' }; },
    fields: function () {
      return [
        { k: 'q', label: 'The question', type: 'text', max: 110 },
        { k: 'clue', label: 'Tense signal words to light up (comma list)', type: 'text', max: 60 },
        { k: 'answer', label: 'Right answer (same tense)', type: 'text', max: 80 },
        { k: 'wrong', label: 'Wrong answers, other tenses (separate with |)', type: 'text', max: 180 },
        { k: 'tense', label: 'Tense name (shown after the reveal)', type: 'text', max: 40 },
        { k: 'why', label: 'The rule (shown after the reveal)', type: 'text', max: 140 }
      ];
    },
    blank: function () { return { q: 'What do you do on Sundays?', clue: 'do', answer: 'I visit my family.', wrong: "I'm visiting my family. | I visited my family.", tense: 'present simple', why: 'do + you + verb = present simple. Answer with the verb, no -ing.' }; }
  });

  /* ======================= ENGINE (shared with the phone) ======================= */
  var ART = ['a', 'an', 'the', ''], AOI = ['at', 'on', 'in'], T2 = ['for', 'since', 'during', 'by', 'until'];
  var PREPS = ['in', 'on', 'at', 'of', 'for', 'to', 'with', 'about', 'from', 'by'];
  function low(s) { return String(s || '').trim().toLowerCase(); }
  function gaps(t) { return String(t || '').split('___').length - 1; }
  function regular(b) { b = low(b).split(' ')[0]; return /e$/.test(b) ? b + 'd' : /[^aeiou]y$/.test(b) ? b.slice(0, -1) + 'ied' : b + 'ed'; }
  function uniq(a) { var o = [], seen = {}; a.forEach(function (x) { var k = low(x); if (x && !seen[k]) { seen[k] = 1; o.push(x); } }); return o; }
  function ea(game, list, id, f) { return WU.editAttr(game, list, id, f); }

  // Each topic: where its items come from, which items fit, and how one item becomes a question.
  // A question: { text (with one ___), verb, opts [labels], ans (index), fill, why, whyAttr, pic, textAttr, tag }.
  var TOPICS = [
    { id: 'articles', k: 'tArt', game: 'articles', list: 'items',
      ok: function (x) { return gaps(x.text) === 1 && String(x.answer).indexOf('/') < 0 && ART.indexOf(low(x.answer)) >= 0; },
      build: function (x, S, pool) {
        var used = ART.filter(function (a) { return pool.some(function (y) { return low(y.answer) === a; }); });
        if (used.indexOf(low(x.answer)) < 0) used.push(low(x.answer));
        used = ART.filter(function (a) { return used.indexOf(a) >= 0; });
        return { text: x.text, opts: used.map(function (a) { return a || S.none; }), ans: used.indexOf(low(x.answer)), fill: low(x.answer), why: x.why, pic: x.pic, src: 1 };
      } },
    { id: 'ptime', k: 'tTime', game: 'pinit', list: 'items', ok: function (x) { return x.set === 'aoi' && x.kind === 'time' && gaps(x.text) === 1 && AOI.indexOf(low(x.answer)) >= 0; },
      build: function (x) { return { text: x.text, opts: AOI, ans: AOI.indexOf(low(x.answer)), fill: x.answer, why: x.why, pic: x.pic, src: 1 }; } },
    { id: 'pplace', k: 'tPlace', game: 'pinit', list: 'items', ok: function (x) { return x.set === 'aoi' && x.kind === 'place' && gaps(x.text) === 1 && AOI.indexOf(low(x.answer)) >= 0; },
      build: function (x) { return { text: x.text, opts: AOI, ans: AOI.indexOf(low(x.answer)), fill: x.answer, why: x.why, pic: x.pic, src: 1 }; } },
    { id: 'ptime2', k: 'tTime2', game: 'pinit', list: 'items', ok: function (x) { return x.set === 'time2' && gaps(x.text) === 1 && T2.indexOf(low(x.answer)) >= 0; },
      build: function (x) { return { text: x.text, opts: T2, ans: T2.indexOf(low(x.answer)), fill: x.answer, why: x.why, pic: x.pic, src: 1 }; } },
    { id: 'nowing', k: 'tNow', game: 'nowing', list: 'items', ok: function (x) { return x.text && gaps(x.text) <= 1; },
      build: function (x, S) {
        var g = gaps(x.text) === 1;
        return { text: x.text, verb: g ? x.verb : '', opts: [S.oNow, S.oAlw], ans: x.answer === 'now' ? 0 : 1, fill: g ? x.form : null, why: x.why, pic: x.pic, src: 1 };
      } },
    { id: 'nearfar', k: 'tNear', game: 'nearfar', list: 'things', ok: function (x) { return !!kit.normWord(x).text; },
      build: function (x, S) {
        var w = kit.normWord(x), many = Math.random() < 0.5, far = Math.random() < 0.5, i = (many ? 2 : 0) + (far ? 1 : 0);
        var words = ['this', 'that', 'these', 'those'], noun = many ? (w.pl || WU.guessPlural(w.text)) : w.text;
        return { text: kit.fill(many ? S.manyFrame : S.oneFrame, { w: noun }), opts: words, ans: i, fill: words[i], why: S[['nearOne', 'farOne', 'nearMany', 'farMany'][i]],
          whyAttr: scr.ea(['nearOne', 'farOne', 'nearMany', 'farMany'][i]), scene: { pic: w.pic || x.pic, many: many, far: far }, src: 0 };
      } },
    { id: 'sticky', k: 'tSticky', game: 'sticky', list: 'words', ok: function (x) { return gaps(x.text) === 1 && x.answer; },
      build: function (x, S, pool) {
        var others = uniq(WU.shuffle(pool.map(function (y) { return y.answer; }).concat(PREPS))).filter(function (p) { return low(p) !== low(x.answer); }).slice(0, 3);
        var opts = WU.shuffle([x.answer].concat(others));
        return { text: x.text, opts: opts, ans: opts.indexOf(x.answer), fill: x.answer, why: x.example, whyF: 'example', src: 1 };
      } },
    { id: 'past', k: 'tPast', game: 'volcano', list: 'verbs', ok: function (x) { return x.base && x.past; },
      build: function (x, S) { return verbQ(x, S, 'past'); } },
    { id: 'pp', k: 'tPP', game: 'volcano', list: 'verbs', ok: function (x) { return x.base && x.pp; },
      build: function (x, S) { return verbQ(x, S, 'pp'); } },
    { id: 'split', k: 'tSplit', game: 'phrasal', list: 'verbs', ok: function (x) { return (x.sep === 'yes' || x.sep === 'no') && x.verb && x.particle; },
      build: function (x, S) {
        var a = x.verb + ' it ' + x.particle, b = x.verb + ' ' + x.particle + ' it', opts = [a, b];
        return { text: x.verb + ' ' + x.particle + ' (' + x.meaning + '): ___', tag: S.splitAsk, opts: opts, ans: x.sep === 'yes' ? 0 : 1, fill: x.sep === 'yes' ? a : b,
          why: x.sep === 'yes' ? S.splitYes : S.splitNo, whyAttr: scr.ea(x.sep === 'yes' ? 'splitYes' : 'splitNo'), src: 0 };
      } },
    { id: 'qtense', k: 'tQt', game: 'ggym', list: 'qtense', ok: function (x) { return x.q && x.answer && wrongs(x).length; },
      build: function (x, S) {
        var opts = WU.shuffle([x.answer].concat(wrongs(x)));
        return { text: x.q, qa: true, clue: x.clue, tense: x.tense, tag: S.qtAsk, tagAttr: scr.ea('qtAsk'), opts: opts, ans: opts.indexOf(x.answer), fill: null, why: x.why, textF: 'q', src: 1 };
      } }
  ];
  function wrongs(x) { return uniq(String(x.wrong || '').split('|').map(function (w) { return w.trim(); })).filter(function (w) { return low(w) !== low(x.answer); }).slice(0, 4); }
  function verbQ(x, S, f) {
    var right = x[f], opts = uniq([right, f === 'past' ? x.pp : x.past, regular(x.base), x.base]).slice(0, 4);
    if (opts.length > 3 && low(opts[3]) === low(x.base) && low(x.base) !== low(right)) opts = opts.slice(0, 3).concat([x.base]);
    opts = WU.shuffle(opts);
    return { text: x.base + ' → ___', tag: f === 'past' ? S.pastAsk : S.ppAsk, tagAttr: scr.ea(f === 'past' ? 'pastAsk' : 'ppAsk'), opts: opts, ans: opts.indexOf(right), fill: right,
      why: x.base + ' → ' + x.past + ' → ' + x.pp, src: 0 };
  }
  function topic(id) { return TOPICS.filter(function (t) { return t.id === id; })[0]; }
  function pool(t, level) { return WU.list(t.game, t.list, level).filter(t.ok); }
  function available(level) { return TOPICS.filter(function (t) { return pool(t, level).length >= 3; }); }
  // Build the question for item x of topic t (attributes for Edit mode included).
  function question(t, x, level) {
    var S = scr.get(level), q = t.build(x, S, pool(t, level));
    q.topic = t.id; q.item = x;
    q.textAttr = q.src ? ea(t.game, t.list, x.id, q.textF || 'text') : ' data-auto';
    if (q.qa) { q.tenseAttr = ea(t.game, t.list, x.id, 'tense'); q.optAttr = ea(t.game, t.list, x.id, 'wrong'); q.ansAttr = ea(t.game, t.list, x.id, 'answer'); }
    if (!q.whyAttr) q.whyAttr = t.game === 'volcano' ? ' data-auto' : ea(t.game, t.list, x.id, q.whyF || 'why');
    q.picAttr = x.pic ? ea(t.game, t.list, x.id, 'pic') : '';
    if (q.verb) q.verbAttr = ea(t.game, t.list, x.id, 'verb');
    return q;
  }
  // A player for one screen: picks topics in turn (shuffled, no topic twice in a row) and items through a deck per topic,
  // so every group rotates through each list (WU.shown, keyed by the source list) and nothing repeats before the list is used up.
  function player() {
    var decks = {}, queue = [], last = '';
    return function (ids, level) {
      var ts = ids.map(topic).filter(function (t) { return t && pool(t, level).length >= 3; });
      if (!ts.length) return null;
      queue = queue.filter(function (id) { return ts.some(function (t) { return t.id === id; }); });
      if (!queue.length) { queue = WU.shuffle(ts.map(function (t) { return t.id; })); if (queue.length > 1 && queue[queue.length - 1] === last) queue.unshift(queue.pop()); }
      var t = topic(queue.pop()); last = t.id;
      var d = decks[t.id] = decks[t.id] || kit.deck(), x = d(pool(t, level));
      return x ? question(t, x, level) : null;
    };
  }
  WU.engines = WU.engines || {};
  WU.engines.ggym = { topics: TOPICS, available: available, player: player, screen: scr, store: storeSel, saved: savedSel, lightUp: lightUp };
  // Light up the signal words (whole words / phrases, any case) in plain text; returns escaped HTML.
  function lightUp(txt, clue, on, cls) {
    var cs = on ? String(clue || '').split(',').map(function (c) { return c.trim(); }).filter(Boolean) : [];
    if (!cs.length) return WU.esc(txt);
    var re = new RegExp('(' + cs.map(function (c) { return c.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'); }).sort(function (a, b) { return b.length - a.length; })
      .map(function (c) { return (/^\w/.test(c) ? '\\b' : '') + c + (/\w$/.test(c) ? '\\b' : ''); }).join('|') + ')', 'gi');
    var out = '', last = 0, m;
    while ((m = re.exec(txt))) { out += WU.esc(txt.slice(last, m.index)) + '<mark class="' + (cls || 'ggclue') + '">' + WU.esc(m[0]) + '</mark>'; last = m.index + m[0].length; if (!m[0]) re.lastIndex++; }
    return out + WU.esc(txt.slice(last));
  }
  function savedSel(level) { var all = WU.store.get('ggym-topics', {}) || {}, s = all[level]; return Array.isArray(s) ? s : null; }
  function storeSel(level, ids) { var all = WU.store.get('ggym-topics', {}) || {}; all[level] = ids; WU.store.set('ggym-topics', all); }

  /* ======================= BOARD ======================= */
  var sh, box, st, offContent = null, timers = [], play = player();

  function hand(n) { // n fingers up (thumb = 5th), as in Pin It!
    var f = '';
    for (var i = 0; i < 4; i++) { var up = i < n, x = 18 + i * 17; f += '<rect x="' + x + '" y="' + (up ? 8 : 40) + '" width="14" height="' + (up ? 46 : 16) + '" rx="7" fill="#f5c9a0" stroke="#0d0d0d" stroke-width="4"></rect>'; }
    var th = n >= 5 ? '<rect x="-2" y="30" width="14" height="40" rx="7" fill="#f5c9a0" stroke="#0d0d0d" stroke-width="4" transform="rotate(-30 5 50)"></rect>'
      : '<rect x="2" y="56" width="24" height="14" rx="7" fill="#f5c9a0" stroke="#0d0d0d" stroke-width="4" transform="rotate(-20 14 63)"></rect>';
    return '<svg viewBox="0 0 100 100" class="arhand"><rect x="14" y="44" width="72" height="48" rx="16" fill="#f5c9a0" stroke="#0d0d0d" stroke-width="4"></rect>' + f + th + '</svg>';
  }
  function tkey(i) { return i < 10 ? String((i + 1) % 10) : 'Q'; } // topic keys: 1-9, 0, then Q
  function sel() { var lv = WU.state.level, av = available(lv).map(function (t) { return t.id; }), s = savedSel(lv); return (s || av).filter(function (id) { return av.indexOf(id) >= 0; }); }
  function clearT() { timers.forEach(clearTimeout); timers = []; }
  function scene(sc, S) {
    var one = '<div class="ggthing">' + WU.pic(sc.pic) + '</div>';
    return '<div class="ggscene' + (sc.far ? ' far' : ' near') + (sc.many ? ' many' : '') + '" data-auto>' +
      '<div class="ggme"><svg viewBox="0 0 60 100"><circle cx="30" cy="18" r="13" fill="#f5c9a0" stroke="#0d0d0d" stroke-width="4"></circle><path d="M30 32 V68 M30 68 L16 96 M30 68 L44 96 M30 44 L56 30" stroke="#0d0d0d" stroke-width="6" stroke-linecap="round" fill="none"></path></svg><b' + scr.ea('me') + '>' + WU.esc(S.me) + '</b></div>' +
      '<div class="ggobj">' + one + (sc.many ? one + one : '') + '</div></div>';
  }
  function sentence(q, rev) {
    if (q.qa) return lightUp(q.text, q.clue, rev);
    var parts = String(q.text).split('___'), h = WU.esc(parts[0]);
    for (var i = 1; i < parts.length; i++) {
      if (rev) {
        var f = q.fill == null ? null : String(q.fill);
        if (f && /(^|[.!?]\s+)$/.test(parts[0])) f = f.charAt(0).toUpperCase() + f.slice(1);
        h += f == null ? '<span class="gap"></span>' : '<span class="gfill' + (f === '' ? ' none' : '') + '">' + (f === '' ? '&#8709;' : WU.esc(f)) + '</span>';
      } else h += '<span class="gap"></span>' + (q.verb ? '<span class="nwverb"' + q.verbAttr + '>(' + WU.esc(q.verb) + ')</span>' : '');
      h += WU.esc(parts[i]);
    }
    return h;
  }

  function renderPick() {
    var S = scr.get(), lv = WU.state.level, av = available(lv).map(function (t) { return t.id; }), on = sel(), h = '';
    h += '<div class="ghead">' + kit.chip(S.tag, scr.ea('tag'), '#3d6bff') + '</div>';
    h += '<div class="ggpick"><div class="ggptitle"' + scr.ea('pickTitle') + '>' + WU.esc(S.pickTitle) + '</div><div class="ggpnote"' + scr.ea('pickNote') + '>' + WU.esc(S.pickNote) + '</div><div class="ggtiles">';
    h += TOPICS.map(function (t, i) {
      var ok = av.indexOf(t.id) >= 0, isOn = ok && on.indexOf(t.id) >= 0;
      return '<div class="ggtile' + (isOn ? ' on' : '') + (ok ? '' : ' off') + '" data-t="' + t.id + '"><span class="ggk" data-ctrl>' + tkey(i) + '</span><span class="ggn"' + scr.ea(t.k) + '>' + WU.esc(S[t.k]) + '</span>' +
        (ok ? '<span class="ggc" data-auto>' + (isOn ? '✓' : '') + '</span>' : '<span class="ggx"' + scr.ea('notHere') + '>' + WU.esc(S.notHere) + '</span>') + '</div>';
    }).join('') + '</div></div>';
    box.querySelector('.layer').innerHTML = h;
    kit.tap(box.querySelectorAll('.ggtile:not(.off)'), function (el) { toggle(el.getAttribute('data-t')); });
    var hs = [['SPACE', 'start'], ['1-0, Q', 'topic on / off'], ['A', 'all / none'], ['Esc', 'home']];
    kit.hints(sh.root, hs, keyAction);
    kit.go(box, hs[0][1], function () { keyAction('SPACE'); });
  }
  function render() {
    if (st.phase === 'pick') { renderPick(); return; }
    var S = scr.get(), q = st.q, ph = st.phase, rev = ph === 'reveal', t = q ? topic(q.topic) : null, n = sel().length, h = '';
    h += '<div class="ghead">' + kit.chip(S.tag, scr.ea('tag'), '#3d6bff') + (t ? '<div class="gpill ggtopic" data-h="topics"' + scr.ea(t.k) + '>' + WU.esc(S[t.k]) + '</div>' : '') +
      (n > 1 ? '<div class="gpill alt"' + scr.ea('mixed') + '>' + WU.esc(S.mixed) + '</div>' : '') + '</div>';
    var pic = q ? (q.scene ? '<div class="arpic ggpic">' + scene(q.scene, S) + '</div>' : q.pic ? '<div class="arpic"' + q.picAttr + '>' + WU.pic(q.pic) + '</div>' : '') : '';
    h += '<div class="arcard' + (rev ? ' lit' : '') + (q && q.qa ? ' ggqa' : '') + '">' + pic + '<div class="artext"' + (q ? q.textAttr : '') + '>' +
      (q && q.tag ? '<div class="ggask"' + (q.tagAttr || scr.ea('splitAsk')) + '>' + WU.esc(q.tag) + '</div>' : '') + (q ? sentence(q, rev) : '') + '</div></div>';
    h += '<div class="arbottom">';
    if (ph === 'count') h += '<div class="gnum" data-auto>' + st.left + '</div>';
    else if (q) {
      if (ph === 'show') h += '<div class="gshow arshow"' + scr.ea('show') + '>' + WU.esc(S.show) + '</div>';
      h += '<div class="arcards' + (q.qa ? ' ggqa' : q.opts.length > 3 ? ' five' : '') + '">' + q.opts.map(function (o, i) {
        var at = q.qa ? (i === q.ans ? q.ansAttr : q.optAttr) : ' data-auto';
        return '<div class="arc' + (rev ? (q.ans === i ? ' ok' : ' dim') : '') + '">' + hand(i + 1) + '<div class="arw"' + at + '>' + WU.esc(o) + '</div></div>';
      }).join('') + '</div>';
      if (rev) {
        h += '<div class="arafter">';
        if (S.whyShow && q.why) h += '<div class="arwhy">' + (q.qa && q.tense ? '<b class="ggtense"' + q.tenseAttr + '>' + WU.esc(q.tense) + '</b>' : S.whyLabel ? '<b' + scr.ea('whyLabel') + '>' + WU.esc(S.whyLabel) + '</b>' : '') + '<span' + q.whyAttr + '>' + WU.esc(q.why) + '</span></div>';
        h += gram.who(S.say, scr.ea('say'), st.who) + '</div>';
      } else if (ph === 'ask' && S.ruleShow && S.rule) h += '<div class="rule"' + scr.ea('rule') + '>' + WU.esc(S.rule) + '</div>';
    }
    h += '</div>';
    box.querySelector('.layer').innerHTML = h;
    kit.fit(box.querySelector('.artext'), q && q.qa ? 96 : q && (q.pic || q.scene) ? 100 : 108, 44);
    if (q && q.qa) box.querySelectorAll('.arcards.ggqa .arw').forEach(function (el) { kit.fit(el, 50, 26); });
    var tb = box.querySelector('[data-h="topics"]'); if (tb) tb.onclick = function (e) { if (!WU.editing) { e.stopPropagation(); keyAction('M'); } };
    kit.tap(box.querySelectorAll('.arcard'), function () { keyAction('SPACE'); });
    var sc = WU.state.teams ? [['S', 'scores']] : [];
    var hs = ph === 'ask' ? [['SPACE', '3, 2, 1... show!'], ['M', 'topics'], ['N', 'other sentence'], ['Esc', 'home']]
      : ph === 'count' ? [['SPACE', 'show now'], ['Esc', 'home']]
      : ph === 'show' ? [['SPACE', 'reveal'], ['Esc', 'home']]
      : [['SPACE', 'next sentence'], ['M', 'topics'], ['P', 'other student'], ['Esc', 'home']];
    kit.hints(sh.root, hs.concat(sc), keyAction);
    kit.go(box, hs[0][1], function () { keyAction('SPACE'); });
  }

  /* ---------- flow ---------- */
  function toggle(id) {
    var lv = WU.state.level, on = sel(), i = on.indexOf(id);
    if (i >= 0) on.splice(i, 1); else on.push(id);
    storeSel(lv, on); WU.sound.clack(); render();
  }
  function start() {
    if (!sel().length) { WU.toast(scr.get().pickNote); return; }
    st.q = play(sel(), WU.state.level); if (!st.q) return;
    st.phase = 'ask'; WU.sound.pop(); render();
  }
  function countdown() {
    var n = Math.max(0, Math.min(10, +scr.get().count || 0));
    clearT();
    if (!n) { showNow(); return; }
    st.phase = 'count'; st.left = n; render(); WU.sound.beep(660);
    var tick = function () {
      if (!st || st.phase !== 'count') return;
      st.left--;
      if (st.left <= 0) { showNow(); return; }
      WU.sound.beep(660); render(); timers.push(setTimeout(tick, 1000));
    };
    timers.push(setTimeout(tick, 1000));
  }
  function showNow() { clearT(); st.phase = 'show'; WU.sound.slam(); render(); }
  function reveal() { clearT(); st.phase = 'reveal'; st.who = kit.student(); WU.sound.ding(); render(); }
  function next() { clearT(); start(); }
  function keyAction(k) {
    if (!st) return;
    var ph = st.phase;
    if (ph === 'pick') {
      if (k === 'SPACE') start();
      else if (/^[0-9Q]$/.test(k)) { var t = TOPICS[k === 'Q' ? 10 : (+k + 9) % 10]; if (t && available(WU.state.level).indexOf(t) >= 0) toggle(t.id); }
      else if (k === 'A') { var av = available(WU.state.level).map(function (x) { return x.id; }); storeSel(WU.state.level, sel().length === av.length ? [] : av); WU.sound.clack(); render(); }
      else if (k === 'Esc') WU.go('home');
      return;
    }
    if (k === 'SPACE') { if (ph === 'ask') countdown(); else if (ph === 'count') showNow(); else if (ph === 'show') reveal(); else next(); }
    else if (k === 'M') { if (ph !== 'count') { clearT(); st.phase = 'pick'; WU.sound.clack(); render(); } }
    else if (k === 'N') { if (ph === 'ask') { st.q = play(sel(), WU.state.level) || st.q; WU.sound.clack(); render(); } }
    else if (k === 'P') { if (ph === 'reveal') { st.who = kit.student([st.who]); WU.sound.clack(); render(); } }
    else if (k === 'S') sh.toggleScores();
    else if (k === 'Esc') WU.go('home');
  }
  function refresh() {
    if (!st) return;
    if (st.phase !== 'pick' && st.q) { var t = topic(st.q.topic), x = pool(t, WU.state.level).filter(function (y) { return y.id === st.q.item.id; })[0]; if (x && st.q.src) { var keep = st.q; st.q = question(t, x, WU.state.level); if (keep.scene) st.q.scene = keep.scene; } }
    if (st.phase !== 'count') render();
  }

  WU.views.ggym = {
    title: 'Grammar Gym',
    teacher: function () {
      if (!st) return null;
      var q = st.q, S = scr.get(), sec = [], info = [];
      if (st.phase === 'pick') { info.push({ label: 'Topics on', text: sel().map(function (id) { return S[topic(id).k]; }).join(' · ') || '-' }); return { secret: [], info: info }; }
      if (q) {
        sec.push({ label: 'Answer', text: (q.ans + 1) + ' = ' + q.opts[q.ans], big: true });
        if (q.tense) sec.push({ label: 'Tense', text: q.tense });
        if (q.why) sec.push({ label: 'Why', text: q.why });
        info.push({ label: 'Topic', text: S[topic(q.topic).k] }); info.push({ label: 'Sentence', text: q.text });
      }
      if (st.who && st.phase === 'reveal') info.push({ label: 'Says it', text: st.who });
      return { secret: sec, info: info };
    },
    help: function () { return [['Space', 'start / countdown / reveal / next'], ['M', 'back to the topics'], ['1 - 9, 0, Q', 'topic on / off (topic screen)'], ['A', 'all topics / none (topic screen)'], ['N', 'other sentence'], ['P', 'other student (after the reveal)'], ['1 - 4', 'team point (in a round)'], ['S', 'show / hide scores']]; },
    mount: function (el) {
      sh = gram.shell(el, 'arg ggg', 'Grammar Gym', 'ggym-sb'); box = sh.box;
      st = { phase: 'pick', q: null, who: null };
      render();
      if (document.fonts && document.fonts.ready) document.fonts.ready.then(function () { if (st && st.phase !== 'count') render(); });
      offContent = WU.on('content', refresh);
    },
    unmount: function () { clearT(); if (offContent) offContent(); if (sh) sh.destroy(); sh = box = st = null; },
    onKey: function (e) {
      if (st.phase !== 'pick' && sh.sb && sh.sb.onKey(e)) return true;
      if (e.code === 'Space') { e.preventDefault(); keyAction('SPACE'); return true; }
      if (st.phase === 'pick' && /^[0-9]$/.test(e.key)) { keyAction(e.key); return true; }
      if (st.phase === 'pick' && e.key.toLowerCase() === 'q') { keyAction('Q'); return true; }
      var map = { m: 'M', n: 'N', p: 'P', s: 'S', a: 'A' }, k = map[e.key.toLowerCase()];
      if (k) { keyAction(k); return true; }
    }
  };
})();
