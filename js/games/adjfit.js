/* Warm Up: ADJECTIVE FIT (vocabulary). A topic and a noun; four adjectives. Which ones fit the noun?
   Teams talk while a time bar runs, then 3, 2, 1... show a finger for every adjective that fits.
   Space shows which fit (and which don't) plus an example sentence; then a student makes their own sentence.
   Keys: Space stop talking / show the answer / next, N other noun, T next topic (all topics → each topic), P pick a student, S scores.
   Content: content/adjfit.js through the edit layer (Edit mode, E). */
(function () {
  'use strict';
  var WU = window.WU, kit = WU.kit, gram = WU.gram;
  var COLORS = ['#ff4fc3', '#3d6bff', '#33c24d', '#ff9a1f'];

  var scr = kit.screen({
    game: 'adjfit', title: 'Adjective Fit', content: function () { return WU.content.adjfitScreen; },
    fields: [
      { type: 'head', label: 'Card' },
      { k: 'tag', label: 'Tag at the top (empty = hide)', type: 'text', max: 30 },
      { k: 'topicShow', label: 'Topic tag', type: 'bool' },
      { k: 'allTopics', label: 'Topic tag when all topics play', type: 'text', max: 30 },
      { k: 'task', label: 'Task while teams talk', type: 'text', max: 70 },
      { k: 'thinkSec', label: 'Talking time (seconds, 0 = no bar)', type: 'num', min: 0, max: 300 },
      { k: 'show', label: 'Countdown line (after the talking time)', type: 'text', max: 70 },
      { type: 'head', label: 'Answer' },
      { k: 'fitLabel', label: 'Stamp on an adjective that fits', type: 'text', max: 20 },
      { k: 'noLabel', label: "Stamp on one that doesn't fit", type: 'text', max: 20 },
      { k: 'exLabel', label: 'Label before the example', type: 'text', max: 16 },
      { k: 'more', label: 'Follow-up task', type: 'text', max: 70 }
    ].concat(kit.demoFields)
  });
  WU.registerList('adjfit', 'items', {
    gameTitle: 'Adjective Fit', label: 'Nouns and adjectives',
    defaults: function (l) { return WU.content.adjfit[l].items; },
    norm: function (r) { return { topic: r.topic || '', noun: r.noun || '', a1: r.a1 || '', a2: r.a2 || '', a3: r.a3 || '', a4: r.a4 || '', good: String(r.good || ''), ex: r.ex || '' }; },
    fields: function () {
      return [{ k: 'topic', label: 'Topic', type: 'text', max: 40 },
        { k: 'noun', label: 'Noun', type: 'text', max: 30 },
        { k: 'a1', label: 'Adjective 1', type: 'text', max: 30 }, { k: 'a2', label: 'Adjective 2', type: 'text', max: 30 },
        { k: 'a3', label: 'Adjective 3', type: 'text', max: 30 }, { k: 'a4', label: 'Adjective 4', type: 'text', max: 30 },
        { k: 'good', label: 'Which fit? Numbers with commas (e.g. 1,3)', type: 'text', max: 10 },
        { k: 'ex', label: 'Example sentence (shown with the answer)', type: 'text', max: 120 }];
    },
    blank: function () { return { topic: 'Food', noun: 'soup', a1: 'hot', a2: 'tall', a3: 'delicious', a4: 'angry', good: '1,3', ex: 'I like hot soup.' }; }
  });

  // The numbers (1-4) of the adjectives that fit.
  function goods(s) {
    var out = [];
    String(s && s.good || '').split(/[^1-4]+/).forEach(function (x) { var n = +x; if (n >= 1 && n <= 4 && out.indexOf(n) < 0) out.push(n); });
    return out.sort();
  }
  function ok(s) { return !!(s && s.noun && s.a1 && s.a2 && s.a3 && s.a4 && goods(s).length); }
  function topics(list) {
    var t = [];
    list.forEach(function (s) { if (s.topic && t.indexOf(s.topic) < 0) t.push(s.topic); });
    return t;
  }
  WU.engines = WU.engines || {};
  WU.engines.adjfit = { ok: ok, goods: goods, topics: topics };

  var sh, box, st, offContent = null, deck = kit.deck(), bar = gram.bar(), topicSel = '';
  function S() { return scr.get(); }
  function all() { return WU.list('adjfit', 'items', WU.state.level).filter(ok); }
  function pool() {
    var a = all();
    if (topicSel && topics(a).indexOf(topicSel) < 0) topicSel = '';
    return topicSel ? a.filter(function (s) { return s.topic === topicSel; }) : a;
  }
  function item() { return WU.list('adjfit', 'items', WU.state.level).filter(function (s) { return s.id === st.id; })[0] || null; }
  function newItem() { var s = deck(pool()); st.id = s ? s.id : null; st.phase = 'think'; st.who = null; }

  function render() {
    var s = S(), c = item(), ph = st.phase, h = '';
    var topicTxt = topicSel || (c && c.topic) || '';
    h += '<div class="ghead">' + kit.chip(s.tag, scr.ea('tag'), '#ff9a1f') +
      (s.topicShow && topicTxt && !(st.demo && s.demo) ? '<div class="gpill alt afunit"' + (topicSel ? ' data-auto' : WU.editAttr('adjfit', 'items', c.id, 'topic')) + '>' + WU.esc(topicTxt) + '</div>' : '') +
      (s.topicShow && !topicSel && !(st.demo && s.demo) ? '<div class="gpill afall"' + scr.ea('allTopics') + '>' + WU.esc(s.allTopics) + '</div>' : '') +
      (st.demo && s.demo ? '<div class="demo"' + scr.ea('demo') + '>' + WU.esc(s.demo) + '</div>' : '') + '</div>';
    if (ph === 'think') h += bar.html();
    if (!c) { h += '<div class="afempty" data-ctrl>No nouns for this level yet. Press E to add some.</div>'; box.querySelector('.layer').innerHTML = h; renderHints(); return; }
    var g = goods(c);
    h += '<div class="afnoun"><span class="afgap" data-ctrl>___</span><span class="afn"' + WU.editAttr('adjfit', 'items', c.id, 'noun') + '>' + WU.esc(c.noun) + '</span></div>';
    h += '<div class="afgrid">';
    for (var i = 1; i <= 4; i++) {
      var fit = g.indexOf(i) >= 0, cls = ph === 'reveal' ? (fit ? ' fit' : ' nofit') : '';
      h += '<div class="afcard' + cls + '" style="--c:' + COLORS[i - 1] + '"><span class="afnum" data-auto>' + i + '</span>' +
        '<span class="afword"' + WU.editAttr('adjfit', 'items', c.id, 'a' + i) + '>' + WU.esc(c['a' + i]) + '</span>' +
        (ph === 'reveal' ? '<span class="afstamp"' + scr.ea(fit ? 'fitLabel' : 'noLabel') + '>' + WU.esc(fit ? s.fitLabel : s.noLabel) + '</span>' : '') + '</div>';
    }
    h += '</div><div class="afbottom">';
    if (ph === 'think') h += '<div class="afbig"' + scr.ea('task') + '>' + WU.esc(s.task) + '</div>';
    else if (ph === 'show') h += '<div class="afbig hot"' + scr.ea('show') + '>' + WU.esc(s.show) + '</div>';
    else {
      if (c.ex) h += '<div class="afex"><span class="afel"' + scr.ea('exLabel') + '>' + WU.esc(s.exLabel) + '</span><span class="afet"' + WU.editAttr('adjfit', 'items', c.id, 'ex') + '>' + WU.esc(c.ex) + '</span></div>';
      h += '<div class="afmore"><span' + scr.ea('more') + '>' + WU.esc(s.more) + '</span>' + (st.who ? ' <b data-auto>' + WU.esc(st.who) + '</b>' : '') + '</div>';
    }
    h += '</div>';
    box.querySelector('.layer').innerHTML = h;
    kit.fit(box.querySelector('.afn'), 120, 50);
    box.querySelectorAll('.afword').forEach(function (el) { kit.fit(el, 76, 30); });
    kit.fit(box.querySelector('.afet'), 42, 24);
    if (ph === 'think') bar.redraw(box);
    kit.tap(box.querySelectorAll('.afcard, .afbottom, .afnoun'), function () { keyAction('SPACE'); });
    kit.tap(box.querySelectorAll('.afunit, .afall'), function () { keyAction('T'); });
    renderHints();
  }
  function renderHints() {
    var sc = WU.state.teams ? [['S', 'scores']] : [], ph = st.phase, hs;
    if (ph === 'think') hs = [['SPACE', 'stop talking'], ['N', 'other noun'], ['T', 'topic'], ['Esc', 'home']];
    else if (ph === 'show') hs = [['SPACE', 'show the answer'], ['N', 'other noun'], ['T', 'topic'], ['Esc', 'home']];
    else hs = [['SPACE', 'next noun'], ['P', 'pick a student'], ['T', 'topic'], ['Esc', 'home']];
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
  function next() { bar.stop(); st.demo = false; newItem(); WU.sound.pop(); startThink(); }
  // T: all topics → first topic → second... → all topics.
  function nextTopic() {
    var t = topics(all()), i = t.indexOf(topicSel);
    topicSel = i + 1 < t.length ? t[i + 1] : '';
    next();
  }
  function keyAction(k) {
    if (k === 'SPACE') { st.moved = true; step(); }
    else if (k === 'N') { st.moved = true; next(); }
    else if (k === 'T') { st.moved = true; nextTopic(); }
    else if (k === 'P') { if (st.phase === 'reveal') { st.who = kit.student(st.who ? [st.who] : []); WU.sound.clack(); render(); } }
    else if (k === 'S') sh.toggleScores();
    else if (k === 'Esc') WU.go('home');
  }
  function refresh() {
    if (!st) return;
    if (!st.moved) st.demo = !!S().demoShow;
    if (!ok(item())) { bar.stop(); newItem(); startThink(); return; }
    render();
  }

  WU.views.adjfit = {
    title: 'Adjective Fit',
    teacher: function () {
      if (!st) return null;
      var c = item(), sec = [], info = [];
      if (c && ok(c)) {
        var g = goods(c);
        sec.push({ label: 'Fits ' + c.noun, text: g.map(function (i) { return i + ' ' + c['a' + i]; }).join(' · '), huge: true });
        if (c.ex) sec.push({ label: 'Example', text: c.ex });
        info.push({ label: 'The four', text: [1, 2, 3, 4].map(function (i) { return i + ' ' + c['a' + i]; }).join(' · ') });
      }
      info.push({ label: 'Topic', text: topicSel || 'All topics' });
      if (st.who) info.push({ label: 'Makes a sentence', text: st.who });
      return { secret: sec, info: info };
    },
    help: function () { return [['Space', 'stop talking / show the answer / next noun'], ['N', 'other noun'], ['T', 'next topic (all topics, then one by one)'], ['P', 'pick a student (after the answer)'], ['1 - 4', 'team point'], ['S', 'show / hide scores']]; },
    mount: function (el) {
      sh = gram.shell(el, 'afg', 'Adjective Fit', 'adjfit-sb'); box = sh.box;
      st = { phase: 'think', id: null, demo: !!S().demoShow, who: null, moved: false };
      newItem(); startThink();
      if (document.fonts && document.fonts.ready) document.fonts.ready.then(function () { if (st) render(); });
      offContent = WU.on('content', refresh);
    },
    unmount: function () { bar.stop(); if (offContent) offContent(); if (sh) sh.destroy(); sh = box = st = null; },
    onKey: function (e) {
      if (sh.sb && sh.sb.onKey(e)) return true;
      if (e.code === 'Space') { e.preventDefault(); keyAction('SPACE'); return true; }
      var map = { n: 'N', p: 'P', s: 'S', t: 'T' }, k = map[e.key.toLowerCase()];
      if (k) { keyAction(k); return true; }
    }
  };
})();
