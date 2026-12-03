/* Warm Up: TIME MACHINE (grammar game G6, all levels). Trains: tenses, one family at a time.
   Space spins four windows: WHO (she), DO WHAT (play football), WHEN (since this morning) and TYPE (+ / - / ?).
   WHEN gives away the tense. The picked student builds the sentence; Space reveals it with the tense name.
   T chooses the family: all tenses, simple only, continuous only, perfect only, perfect continuous only,
   present only, past only or future only (from the tenses this level uses).
   Y opens the tense picker: choose 1 or 2 of all 12 tenses, at any level (saved per level; T then also cycles to "MY TENSES").
   Silly mode (Z) mixes in silly subjects and verbs (a penguin, three tiny aliens, steal the moon).
   Verbs are tasks (finish) or activities (no end): deadlines (by 2030) only go with tasks, lengths of time (for two hours) only with activities.
   H shows the pattern and an example in the same tense and type (another subject and verb); the reveal shows them too.
   Keys: Space spin / reveal, H pattern + example, T tense family, Y choose 1-2 tenses, Z silly mode, P other student, 1-4 team points.
   Content: content/timemachine.js (the same lists at every level) and Screen text & timing (tenses per level). */
(function () {
  'use strict';
  var WU = window.WU, kit = WU.kit, gram = WU.gram;

  var TENSES = ['ps', 'pc', 'pp', 'ppc', 'pas', 'pac', 'pap', 'papc', 'fs', 'fc', 'fp', 'fpc'];
  var FAMILIES = [
    ['all', TENSES], ['simple', ['ps', 'pas', 'fs']], ['cont', ['pc', 'pac', 'fc']], ['perf', ['pp', 'pap', 'fp']], ['perfc', ['ppc', 'papc', 'fpc']],
    ['present', ['ps', 'pc', 'pp', 'ppc']], ['past', ['pas', 'pac', 'pap', 'papc']], ['future', ['fs', 'fc', 'fp', 'fpc']]
  ];
  var TNAMES = { ps: 'present simple', pc: 'present continuous', pp: 'present perfect', ppc: 'present perfect continuous', pas: 'past simple', pac: 'past continuous',
    pap: 'past perfect', papc: 'past perfect continuous', fs: 'future simple', fc: 'future continuous', fp: 'future perfect', fpc: 'future perfect continuous' };
  var TOPTS = TENSES.map(function (t) { return [t, TNAMES[t]]; });

  var fields = [
    { type: 'head', label: 'The machine' },
    { k: 'tag', label: 'Tag at the top (empty = hide)', type: 'text', max: 24 },
    { k: 'lWho', label: 'Window 1', type: 'text', max: 14 }, { k: 'lWhat', label: 'Window 2', type: 'text', max: 14 },
    { k: 'lWhen', label: 'Window 3', type: 'text', max: 14 }, { k: 'lSign', label: 'Window 4', type: 'text', max: 14 },
    { k: 'who', label: 'Picked student ({name})', type: 'text', max: 50 },
    { k: 'rule', label: 'Rule line', type: 'text', max: 90 }, { k: 'ruleShow', label: 'Rule line', type: 'bool' },
    { k: 'seconds', label: 'Time bar (seconds, 0 = none)', type: 'num', min: 0, max: 60 },
    { type: 'head', label: 'Sentence types' },
    { k: 'sPlus', label: 'Positive', type: 'bool', on: 'Use', off: "Don't use" }, { k: 'plus', label: 'Positive: symbol', type: 'text', max: 4 }, { k: 'plusName', label: 'Positive: word', type: 'text', max: 16 },
    { k: 'sMinus', label: 'Negative', type: 'bool', on: 'Use', off: "Don't use" }, { k: 'minus', label: 'Negative: symbol', type: 'text', max: 4 }, { k: 'minusName', label: 'Negative: word', type: 'text', max: 16 },
    { k: 'sQ', label: 'Question', type: 'bool', on: 'Use', off: "Don't use" }, { k: 'q', label: 'Question: symbol', type: 'text', max: 4 }, { k: 'qName', label: 'Question: word', type: 'text', max: 16 },
    { k: 'goingTo', label: 'Future simple: also show "going to"', type: 'bool', on: 'Show', off: 'Hide' }, { k: 'orWord', label: 'Word between the two answers', type: 'text', max: 8 },
    { k: 'noIQ', label: 'Questions with "I" (Am I...? Have I...?)', type: 'bool', on: 'Present simple only', off: 'All tenses' },
    { type: 'head', label: 'Silly mode (Z key)' },
    { k: 'silly', label: 'Label when Silly mode is on', type: 'text', max: 20 },
    { k: 'sillyChance', label: 'Silly mode: how often a silly subject / verb comes (%)', type: 'num', min: 0, max: 100 },
    { type: 'head', label: 'Tenses used at this level' }
  ];
  TENSES.forEach(function (t) { fields.push({ k: 't_' + t, label: TNAMES[t], type: 'bool', on: 'Use', off: "Don't use" }); });
  fields.push({ type: 'head', label: 'Pattern and example (H key)' },
    { k: 'lPattern', label: 'Label: pattern', type: 'text', max: 14 }, { k: 'lExample', label: 'Label: example', type: 'text', max: 14 },
    { k: 'hintAuto', label: 'Pattern + example before the answer', type: 'bool', on: 'Always', off: 'Only with H' },
    { k: 'revealExample', label: 'Pattern + example after the reveal', type: 'bool', on: 'Show', off: 'Hide' });
  TENSES.forEach(function (t) { fields.push({ k: 'x_' + t, label: 'Pattern: ' + TNAMES[t], type: 'text', max: 70 }); });
  fields.push({ type: 'head', label: 'Names on screen' });
  TENSES.forEach(function (t) { fields.push({ k: 'n_' + t, label: 'Name: ' + TNAMES[t], type: 'text', max: 32 }); });
  FAMILIES.forEach(function (f) { fields.push({ k: 'f_' + f[0], label: 'Family (T key): ' + f[0], type: 'text', max: 28 }); });
  fields.push({ k: 'f_pick', label: 'Family (T key): the 1-2 tenses you chose (Y key)', type: 'text', max: 28 });
  fields.push({ k: 'demo', label: 'Teacher demo banner (first spin only)', type: 'text', max: 40 }, { k: 'demoShow', label: 'Teacher demo round', type: 'bool', on: 'On', off: 'Off' });

  var scr = kit.screen({ game: 'timemachine', title: 'Time Machine', content: function () { return WU.content.timemachineScreen; }, fields: fields });
  var C = function () { return WU.content.timemachine; };
  var KINDS = [['activity', 'activity: no end (listen to music)'], ['task', 'task: you finish it (write an email)']];
  function normVerb(r) { return { base: r.base || '', s: r.s || '', ing: r.ing || '', past: r.past || '', pp: r.pp || '', rest: r.rest || '', pic: r.pic || '', kind: r.kind === 'task' ? 'task' : 'activity' }; }
  function verbTitle(it) { return (it.base + ' ' + it.rest).trim() || '(empty)'; }
  function verbFields() {
    return [{ k: 'base', label: 'Verb (play)', type: 'text', max: 20 }, { k: 's', label: 'he / she form (plays)', type: 'text', max: 20 }, { k: 'ing', label: '-ing form (playing)', type: 'text', max: 20 },
      { k: 'past', label: 'Past simple (played)', type: 'text', max: 20 }, { k: 'pp', label: 'Past participle (played)', type: 'text', max: 20 },
      { k: 'rest', label: 'Words after the verb (football)', type: 'text', max: 30 }, { k: 'pic', label: 'Picture', type: 'pic' },
      { k: 'kind', label: 'Kind (decides which time phrases it gets)', type: 'select', options: KINDS }];
  }
  function subjectFields() { return [{ k: 'text', label: 'Subject', type: 'text', max: 30 }, { k: 'p', label: 'Person', type: 'select', options: [['1s', 'I'], ['2s', 'you'], ['3s', 'he / she / it'], ['1p', 'we'], ['3p', 'they']] }]; }
  WU.registerList('timemachine', 'subjects', {
    gameTitle: 'Time Machine', label: 'WHO (subjects)', global: true,
    defaults: function () { return C().subjects; },
    norm: function (r) { return { text: r.text || '', p: r.p || '3s' }; },
    fields: subjectFields,
    blank: function () { return { text: 'my sister', p: '3s' }; }
  });
  WU.registerList('timemachine', 'verbs', {
    gameTitle: 'Time Machine', label: 'DO WHAT (verbs)', global: true,
    defaults: function () { return C().verbs; },
    norm: normVerb, title: verbTitle, fields: verbFields,
    blank: function () { return { base: 'play', s: 'plays', ing: 'playing', past: 'played', pp: 'played', rest: 'tennis', pic: '', kind: 'activity' }; }
  });
  WU.registerList('timemachine', 'sillySubjects', {
    gameTitle: 'Time Machine', label: 'Silly mode: WHO', global: true,
    defaults: function () { return C().sillySubjects; },
    norm: function (r) { return { text: r.text || '', p: r.p || '3s' }; },
    fields: subjectFields,
    blank: function () { return { text: 'a dancing cow', p: '3s' }; }
  });
  WU.registerList('timemachine', 'sillyVerbs', {
    gameTitle: 'Time Machine', label: 'Silly mode: DO WHAT', global: true,
    defaults: function () { return C().sillyVerbs; },
    norm: normVerb, title: verbTitle, fields: verbFields,
    blank: function () { return { base: 'dance', s: 'dances', ing: 'dancing', past: 'danced', pp: 'danced', rest: 'with a bear', pic: '', kind: 'activity' }; }
  });
  WU.registerList('timemachine', 'markers', {
    gameTitle: 'Time Machine', label: 'WHEN (time phrases)', global: true,
    defaults: function () { return C().markers; },
    norm: function (r) { return { tense: r.tense || 'ps', text: r.text || '', kind: r.kind === 'deadline' || r.kind === 'duration' ? r.kind : 'any' }; },
    title: function (it) { return it.text + ' (' + TNAMES[it.tense] + ')'; },
    fields: function () {
      return [{ k: 'text', label: 'Time phrase (goes at the end)', type: 'text', max: 50 }, { k: 'tense', label: 'Tense it fits', type: 'select', options: TOPTS },
        { k: 'kind', label: 'Goes with', type: 'select', options: [['any', 'any verb'], ['deadline', 'tasks only (a deadline: by 2030, by the time...)'], ['duration', 'activities only (a length of time: for two hours, all day)']] }];
    },
    blank: function () { return { tense: 'ps', text: 'every morning', kind: 'any' }; }
  });

  var sh, box, st, offContent = null, spinT = null, bar = gram.bar();

  /* ---------- the grammar ---------- */
  function be(p, past) { return past ? (p === '1s' || p === '3s' ? 'was' : 'were') : (p === '1s' ? 'am' : p === '3s' ? 'is' : 'are'); }
  function beNot(p, past) { return past ? (p === '1s' || p === '3s' ? "wasn't" : "weren't") : (p === '1s' ? 'am not' : p === '3s' ? "isn't" : "aren't"); }
  function has(p) { return p === '3s' ? 'has' : 'have'; }
  // [auxiliary, rest-of-verb] for a tense; aux null = no auxiliary (positive simple).
  function verbParts(t, p, v) {
    switch (t) {
      case 'ps': return { aux: p === '3s' ? 'does' : 'do', neg: p === '3s' ? "doesn't" : "don't", plus: p === '3s' ? v.s : v.base, main: v.base };
      case 'pas': return { aux: 'did', neg: "didn't", plus: v.past, main: v.base };
      case 'pc': return { aux: be(p), neg: beNot(p), main: v.ing };
      case 'pac': return { aux: be(p, true), neg: beNot(p, true), main: v.ing };
      case 'pp': return { aux: has(p), neg: has(p) + "n't", main: v.pp };
      case 'ppc': return { aux: has(p), neg: has(p) + "n't", main: 'been ' + v.ing };
      case 'pap': return { aux: 'had', neg: "hadn't", main: v.pp };
      case 'papc': return { aux: 'had', neg: "hadn't", main: 'been ' + v.ing };
      case 'fs': return { aux: 'will', neg: "won't", main: v.base };
      case 'fc': return { aux: 'will', neg: "won't", main: 'be ' + v.ing };
      case 'fp': return { aux: 'will', neg: "won't", main: 'have ' + v.pp };
      case 'fpc': return { aux: 'will', neg: "won't", main: 'have been ' + v.ing };
      case 'going': return { aux: be(p), neg: beNot(p), main: 'going to ' + v.base };
    }
  }
  function cap(s) { return s.charAt(0).toUpperCase() + s.slice(1); }
  // Returns [before-verb, verb words, after] so the verb can be highlighted.
  function build(t, sign, subj, v, when) {
    var vp = verbParts(t, subj.p, v), s = subj.text, end = [v.rest, when].filter(Boolean).join(' ');
    var neg = vp.neg;
    if (sign === 'q') return { pre: '', verb: cap(vp.aux) + ' ' + s + ' ' + vp.main, post: (end ? ' ' + end : '') + '?' };
    if (sign === 'minus') {
      if (subj.p === '1s' && neg === 'am not') return { pre: cap(s) + ' ', verb: "'m not " + vp.main, post: (end ? ' ' + end : '') + '.', glue: true };
      return { pre: cap(s) + ' ', verb: neg + ' ' + vp.main, post: (end ? ' ' + end : '') + '.' };
    }
    return { pre: cap(s) + ' ', verb: vp.plus || (vp.aux + ' ' + vp.main), post: (end ? ' ' + end : '') + '.' };
  }
  function asText(b) { return (b.glue ? b.pre.trim() : b.pre) + b.verb + b.post; }
  function asHTML(b) { return WU.esc(b.glue ? b.pre.trim() : b.pre) + '<em>' + WU.esc(b.verb) + '</em>' + WU.esc(b.post); }
  function answers(rr) {
    var r = round(rr); if (!r) return [];
    var out = [build(r.m.tense, r.sign, r.s, r.v, r.m.text)];
    if (r.m.tense === 'fs' && scr.get().goingTo) out.push(build('going', r.sign, r.s, r.v, r.m.text));
    return out;
  }

  /* ---------- families and the round ---------- */
  function levelTenses() { var S = scr.get(); return TENSES.filter(function (t) { return S['t_' + t]; }); }
  // Tenses the picker offers: all 12 (whatever the level switches on), if they have at least one time phrase.
  function playable() { var lt = TENSES, mk = WU.list('timemachine', 'markers', 0); return lt.filter(function (t) { return mk.some(function (m) { return m.tense === t && m.text; }); }); }
  // The 1-2 tenses the teacher chose (Y key / phone), per level.
  var MAXPICK = 2;
  function picks() { var p = WU.store.get('tm-pick-' + WU.state.level, []), ok = playable(); return ok.filter(function (t) { return Array.isArray(p) && p.indexOf(t) >= 0; }).slice(0, MAXPICK); }
  function setPicks(a) { WU.store.set('tm-pick-' + WU.state.level, (a || []).slice(-MAXPICK)); }
  function pickName(S) { return picks().map(function (t) { return (S['n_' + t] || TNAMES[t]).toUpperCase(); }).join(' + '); }
  function families() {
    var lt = levelTenses(), mk = WU.list('timemachine', 'markers', 0), out = [], seen = {}, pk = picks();
    if (pk.length) { out.push({ id: 'pick', tenses: pk }); seen[pk.join(',')] = 1; }
    FAMILIES.forEach(function (f) {
      // ALL TENSES follows the level; a chosen family (future only...) always has every tense in it.
      var ts = f[1].filter(function (t) { return (f[0] !== 'all' || lt.indexOf(t) >= 0) && mk.some(function (m) { return m.tense === t && m.text; }); }), key = ts.join(',');
      if (!ts.length || seen[key]) return; // same tenses as a family already listed: skip it
      seen[key] = 1; out.push({ id: f[0], tenses: ts });
    });
    return out;
  }
  function family(fid) { var fs = families(), want = fid || (st && st.fam); return fs.filter(function (f) { return f.id === want; })[0] || fs[0] || null; }
  function signs() { var S = scr.get(), o = []; if (S.sPlus) o.push('plus'); if (S.sMinus) o.push('minus'); if (S.sQ) o.push('q'); return o.length ? o : ['plus']; }
  // A task (write an email) never gets a length of time; an activity (listen to music) never gets a deadline.
  function fits(v, m) { return m.kind === 'deadline' ? v.kind === 'task' : m.kind === 'duration' ? v.kind !== 'task' : true; }
  function silly() { return !!WU.store.get('tm-silly', false); }
  // Subjects, verbs and time phrases rotate per group (kit.deck); the tense and + / - / ? stay random.
  var dm = kit.deck(), dv = kit.deck(), ds = kit.deck();
  function L(n) { return WU.list('timemachine', n, 0).filter(function (x) { return x.text || x.base; }); }
  function pickRound(fid) {
    var f = family(fid); if (!f) return null;
    var S = scr.get(), on = silly(), ch = Math.max(0, Math.min(100, +S.sillyChance || 0));
    var subs = L('subjects'), verbs = L('verbs'), ss = on ? L('sillySubjects') : [], sv = on ? L('sillyVerbs') : [];
    var mk = WU.list('timemachine', 'markers', 0).filter(function (m) { return m.text && f.tenses.indexOf(m.tense) >= 0; });
    // Silly mode: each window is silly or normal on its own.
    var sl = ss.length && (WU.rand(100) < ch || !subs.length) ? 'sillySubjects' : 'subjects', vl = sv.length && (WU.rand(100) < ch || !verbs.length) ? 'sillyVerbs' : 'verbs';
    var sp = sl === 'subjects' ? subs : ss, vp = vl === 'verbs' ? verbs : sv;
    if (!sp.length || !vp.length || !mk.length) return null;
    // Only tenses that have a time phrase with at least one verb that fits it.
    var ok = function (m) { return vp.some(function (v) { return fits(v, m); }); };
    var ts = f.tenses.filter(function (x) { return mk.some(function (m) { return m.tense === x && ok(m); }); });
    if (!ts.length) return null;
    // Pick the tense first (so a tense with many time phrases does not come up more often).
    var t = WU.pick(ts), m = dm(mk.filter(function (x) { return x.tense === t && ok(x); }));
    var v = dv(vp.filter(function (x) { return fits(x, m); })), sign = WU.pick(signs());
    // "Am I...? Have I...?" sound odd: questions with I only in the present simple (unless switched off).
    var sp2 = sign === 'q' && t !== 'ps' && S.noIQ ? sp.filter(function (x) { return x.p !== '1s'; }) : sp;
    return { sid: ds(sp2.length ? sp2 : sp).id, sl: sl, vid: v.id, vl: vl, mid: m.id, sign: sign };
  }
  function round(rr) {
    rr = rr || (st && st.r); if (!rr) return null;
    var s = WU.list('timemachine', rr.sl || 'subjects', 0).filter(function (x) { return x.id === rr.sid; })[0];
    var v = WU.list('timemachine', rr.vl || 'verbs', 0).filter(function (x) { return x.id === rr.vid; })[0];
    var m = WU.list('timemachine', 'markers', 0).filter(function (x) { return x.id === rr.mid; })[0];
    return s && v && m ? { s: s, v: v, m: m, sign: rr.sign } : null;
  }

  // An example in the same tense and type (+ / - / ?) with another subject, verb and time phrase:
  // it shows the pattern without giving the answer away.
  function makeExample(rr) {
    var r = round(rr); if (!r) return null;
    var S = scr.get(), t = r.m.tense;
    var subs = L('subjects').filter(function (x) { return x.id !== r.s.id && !(r.sign === 'q' && t !== 'ps' && S.noIQ && x.p === '1s'); });
    var mk = WU.list('timemachine', 'markers', 0).filter(function (m) { return m.text && m.tense === t; });
    var vs = L('verbs').filter(function (v) { return v.id !== r.v.id && v.base !== r.v.base && mk.some(function (m) { return fits(v, m); }); });
    if (!subs.length || !vs.length) return null;
    var v = WU.pick(vs), ms = mk.filter(function (m) { return fits(v, m); }), m2 = ms.filter(function (m) { return m.id !== r.m.id; });
    return { s: WU.pick(subs), v: v, m: WU.pick(m2.length ? m2 : ms), sign: r.sign };
  }
  function patternHTML() {
    var S = scr.get(), r = round(); if (!r) return '';
    return '<div class="tmpat"><b' + scr.ea('lPattern') + '>' + WU.esc(S.lPattern) + '</b><span' + scr.ea('x_' + r.m.tense) + '>' + WU.esc(S['x_' + r.m.tense]) + '</span></div>';
  }
  function exampleLine() {
    var S = scr.get(), e = st.ex; if (!e) return '';
    return '<div class="tmpat ex"><b' + scr.ea('lExample') + '>' + WU.esc(S.lExample) + '</b><span data-auto>' + asHTML(build(e.m.tense, e.sign, e.s, e.v, e.m.text)) + '</span></div>';
  }
  function exampleHTML() { return round() ? '<div class="tmhint">' + patternHTML() + exampleLine() + '</div>' : ''; }

  // The same grammar for the phone version (js/phone/): pick a round, read it back, build the answers and an example.
  WU.engines = WU.engines || {};
  WU.engines.timemachine = {
    TNAMES: TNAMES, scr: scr, families: families, pick: pickRound, round: round, answers: answers, example: makeExample,
    build: build, asText: asText, asHTML: asHTML, silly: silly, playable: playable, picks: picks, setPicks: setPicks, MAXPICK: MAXPICK
  };

  /* ---------- screen ---------- */
  function win(label, la, body, cls) { return '<div class="tmwin ' + (cls || '') + '"><div class="tml"' + scr.ea(la) + '>' + WU.esc(label) + '</div><div class="tmv">' + body + '</div></div>'; }
  function render() {
    var S = scr.get(), ph = st.phase, r = round(), f = family(), h = '';
    h += '<div class="ghead">' + kit.chip(S.tag, scr.ea('tag'), '#3d6bff') +
      (f ? (f.id === 'pick' ? '<div class="gpill tmfam" data-h="fam" data-auto>' + WU.esc(pickName(S)) + '</div>'
        : '<div class="gpill tmfam" data-h="fam"' + scr.ea('f_' + f.id) + '>' + WU.esc(S['f_' + f.id]) + '</div>') : '') +
      (silly() && S.silly ? '<div class="gpill tmsilly"' + scr.ea('silly') + '>' + WU.esc(S.silly) + '</div>' : '') +
      (st.demo && S.demo ? '<div class="demo"' + scr.ea('demo') + '>' + WU.esc(S.demo) + '</div>' : '') + '</div>';
    if (+S.seconds > 0) h += bar.html();
    var spin = ph === 'spin';
    if (r) {
      var sym = { plus: S.plus, minus: S.minus, q: S.q }[r.sign], nm = { plus: S.plusName, minus: S.minusName, q: S.qName }[r.sign], sk = { plus: 'plus', minus: 'minus', q: 'q' }[r.sign];
      h += '<div class="tmrow' + (spin ? ' spin' : '') + '">' +
        win(S.lWho, 'lWho', '<div class="tmt" data-edit="timemachine:' + (st.r.sl || 'subjects') + ':' + r.s.id + ':text">' + WU.esc(r.s.text) + '</div>', 'who') +
        win(S.lWhat, 'lWhat', (r.v.pic ? '<div class="tmpic" data-edit="timemachine:' + (st.r.vl || 'verbs') + ':' + r.v.id + ':pic">' + WU.pic(r.v.pic) + '</div>' : '') +
          '<div class="tmt" data-edit="timemachine:' + (st.r.vl || 'verbs') + ':' + r.v.id + ':base">' + WU.esc((r.v.base + ' ' + r.v.rest).trim()) + '</div>', 'what') +
        win(S.lWhen, 'lWhen', '<div class="tmt" data-edit="timemachine:markers:' + r.m.id + ':text">' + WU.esc(r.m.text) + '</div>', 'when') +
        win(S.lSign, 'lSign', '<div class="tmsym ' + r.sign + '"' + scr.ea(sk) + '>' + WU.esc(sym) + '</div><div class="tmsn"' + scr.ea(sk + 'Name') + '>' + WU.esc(nm) + '</div>', 'sign') + '</div>';
    } else h += '<div class="tmrow"><div class="gbig" data-ctrl>No tenses or time phrases for this level (Edit mode).</div></div>';
    h += '<div class="tmbottom">';
    if (ph === 'reveal' && r) {
      var ans = answers();
      h += '<div class="brow tmtop"><div class="tmtense"' + scr.ea('n_' + r.m.tense) + '>' + WU.esc(S['n_' + r.m.tense]) + '</div>' + (S.revealExample ? patternHTML() : '') + '</div>';
      h += gram.answer('', '', ans.map(asHTML).join(' <span class="tmor">' + WU.esc(S.orWord || 'or') + '</span> '), ' data-auto');
      if (S.revealExample) h += exampleLine();
    } else if (!spin) {
      h += '<div class="brow">' + gram.who(S.who, scr.ea('who'), st.who) + '</div>';
      if (r && (st.hint || S.hintAuto)) h += exampleHTML();
      else if (S.ruleShow && S.rule) h += '<div class="rule"' + scr.ea('rule') + '>' + WU.esc(S.rule) + '</div>';
    }
    h += '</div>';
    box.querySelector('.layer').innerHTML = h;
    box.querySelectorAll('.tmwin .tmt').forEach(function (t) { kit.fit(t, 76, 34); });
    var a = box.querySelector('.gans-t'); if (a) kit.fit(a, 56, 26);
    box.querySelectorAll('.tmpat span').forEach(function (x) { kit.fit(x, x.parentNode.classList.contains('ex') ? 36 : 32, 20); });
    var fb = box.querySelector('[data-h="fam"]'); if (fb) fb.onclick = function (e) { if (!WU.editing) { e.stopPropagation(); cycleFamily(); } };
    bar.redraw(box);
    renderHints();
  }
  function renderHints() {
    var sc = WU.state.teams ? [['S', 'scores']] : [], ph = st.phase;
    var hk = scr.get().hintAuto ? [] : [['H', st.hint ? 'hide example' : 'example']];
    var hs = ph === 'ask' ? [['SPACE', 'reveal']].concat(hk, [['T', 'tenses'], ['Y', 'choose tenses']]).concat([ ['Z', silly() ? 'silly off' : 'silly mode'], ['P', 'other student'], ['Esc', 'home']])
      : ph === 'spin' ? [['Esc', 'home']]
      : [['SPACE', 'spin'], ['T', 'tenses'], ['Y', 'choose tenses'], ['Z', silly() ? 'silly off' : 'silly mode'], ['Esc', 'home']];
    kit.hints(sh.root, hs.concat(sc), keyAction);
  }

  /* ---------- flow ---------- */
  function spin() {
    clearInterval(spinT); bar.stop();
    if (!pickRound()) { st.r = null; st.phase = 'ask'; render(); return; }
    st.phase = 'spin'; var n = 0;
    WU.sound.clack();
    spinT = setInterval(function () {
      if (!st) { clearInterval(spinT); return; }
      st.r = pickRound(); WU.sound.tick(n % 2); render();
      if (++n >= (WU.isCalm() ? 1 : 9)) { clearInterval(spinT); spinT = null; land(); }
    }, 80);
  }
  function land() {
    var S = scr.get(); st.phase = 'ask'; st.hint = false; st.ex = makeExample(); st.who = kit.student(st.who ? [st.who] : null); WU.sound.slam(); render();
    bar.start(box, Math.max(0, Math.min(60, +S.seconds || 0)), function () { if (st && st.phase === 'ask') render(); });
  }
  function reveal() { bar.stop(); st.phase = 'reveal'; WU.sound.ding(); render(); }
  function cycleFamily() {
    var fs = families(); if (!fs.length) return;
    var i = fs.map(function (f) { return f.id; }).indexOf(family() ? family().id : ''), nf = fs[(i + 1) % fs.length];
    st.fam = nf.id; WU.store.set('tm-fam-' + WU.state.level, st.fam);
    WU.sound.clack(); WU.toast(scr.get()['f_' + nf.id] + ': ' + nf.tenses.map(function (t) { return scr.get()['n_' + t]; }).join(', '));
    if (st.phase !== 'spin') { st.demo = false; spin(); }
  }
  // Tense picker (Y): click or arrows + Space to tick 1-2 tenses, Enter plays them. A third tick drops the oldest.
  function openPicker() {
    var all = playable(), sel = picks(), cur = 0;
    if (!all.length) return;
    function draw(el) {
      var S = scr.get();
      el.innerHTML = '<div class="panel tmpick" data-ctrl><div class="chip-label" style="background:#ffe600">CHOOSE 1 OR 2 TENSES</div>' +
        '<div class="tmp-grid">' + all.map(function (t, i) {
          var n = sel.indexOf(t);
          return '<div class="tmp-i' + (n >= 0 ? ' on' : '') + (i === cur ? ' cur' : '') + '" tabindex="0" data-t="' + t + '"><span class="tmp-n">' + (n >= 0 ? n + 1 : '') + '</span>' + WU.esc(S['n_' + t] || TNAMES[t]) + '</div>';
        }).join('') + '</div>' +
        '<div class="tmp-bot"><span class="note">Click or arrows + Space to choose · Enter to play · C to clear</span>' +
        '<div class="btn" tabindex="0" data-a="clear">Clear</div><div class="btn go" tabindex="0" data-a="go">Play these</div></div></div>';
      el.querySelectorAll('[data-t]').forEach(function (b) { b.onclick = function () { cur = all.indexOf(b.getAttribute('data-t')); toggle(all[cur]); draw(el); }; });
      el.querySelector('[data-a="clear"]').onclick = function () { sel = []; draw(el); };
      el.querySelector('[data-a="go"]').onclick = go;
    }
    function toggle(t) { var i = sel.indexOf(t); if (i >= 0) sel.splice(i, 1); else { sel.push(t); if (sel.length > MAXPICK) sel.shift(); } WU.sound.clack(); }
    function go() {
      var S = scr.get(); setPicks(sel); WU.closeOverlay();
      if (sel.length) { st.fam = 'pick'; WU.toast(S.f_pick + ': ' + sel.map(function (t) { return S['n_' + t]; }).join(' + ')); }
      else { st.fam = 'all'; WU.toast(S.f_all); }
      WU.store.set('tm-fam-' + WU.state.level, st.fam);
      st.moved = true; st.demo = false; if (st.phase !== 'spin') spin();
    }
    WU.openOverlay({
      cls: 'tmpicker', render: draw,
      onKey: function (e) {
        var k = e.key, n = all.length, cols = 4;
        if (k === 'ArrowRight') cur = Math.min(n - 1, cur + 1); else if (k === 'ArrowLeft') cur = Math.max(0, cur - 1);
        else if (k === 'ArrowDown') cur = Math.min(n - 1, cur + cols); else if (k === 'ArrowUp') cur = Math.max(0, cur - cols);
        else if (e.code === 'Space') { e.preventDefault(); toggle(all[cur]); }
        else if (k === 'Enter') { e.preventDefault(); go(); return true; }
        else if (k === 'c' || k === 'C') sel = [];
        else if (k === 'y' || k === 'Y') { WU.closeOverlay(); return true; }
        else return false;
        draw(WU.overlay.el); return true;
      }
    });
  }
  function refresh() { if (!st) return; if (!st.moved) st.demo = !!scr.get().demoShow; if (!round()) st.r = pickRound(); if (st.phase !== 'spin') render(); }
  function keyAction(k) {
    var ph = st.phase;
    if (k === 'SPACE') { st.moved = true; if (ph === 'ask') reveal(); else if (ph === 'reveal') { st.demo = false; spin(); } }
    else if (k === 'T') { st.moved = true; cycleFamily(); }
    else if (k === 'Y') { if (ph !== 'spin') openPicker(); }
    else if (k === 'H') { if (ph === 'ask') { st.hint = !st.hint; WU.sound.clack(); render(); } }
    else if (k === 'Z') { st.moved = true; WU.store.set('tm-silly', !silly()); WU.sound.pop(); WU.toast(silly() ? 'Silly mode ON' : 'Silly mode OFF'); if (st.phase !== 'spin') { st.demo = false; spin(); } }
    else if (k === 'P') { if (ph === 'ask') { st.who = kit.student([st.who]); WU.sound.clack(); render(); } }
    else if (k === 'S') sh.toggleScores();
    else if (k === 'Esc') WU.go('home');
  }

  WU.views.timemachine = {
    title: 'Time Machine',
    teacher: function () {
      if (!st) return null;
      var r = round(), S = scr.get(), f = family(), sec = [], info = [];
      if (r && st.phase !== 'spin') { sec.push({ label: 'Answer', text: answers().map(asText).join(' / '), big: true }); sec.push({ label: 'Tense', text: S['n_' + r.m.tense] }); }
      if (f) info.push({ label: 'Tenses (T / Y)', text: S['f_' + f.id] + ': ' + f.tenses.map(function (t) { return S['n_' + t]; }).join(', ') });
      if (r && st.ex && st.phase !== 'spin') info.push({ label: 'Example (H)', text: S['x_' + r.m.tense] + ' · ' + asText(build(st.ex.m.tense, st.ex.sign, st.ex.s, st.ex.v, st.ex.m.text)) });
      info.push({ label: 'Student', text: st.who || '' });
      if (silly()) info.push({ label: 'Silly mode', text: 'on (Z = off)' });
      return { secret: sec, info: info };
    },
    help: function () { return [['Space', 'reveal / spin again'], ['H', 'pattern + an example in the same tense'], ['T', 'tense family: all, simple, continuous, perfect...'], ['Y', 'choose 1 or 2 specific tenses'], ['Z', 'silly mode on / off (penguins, pirates, aliens...)'], ['P', 'other student'], ['1 - 4', 'team point'], ['S', 'show / hide scores']]; },
    mount: function (el) {
      sh = gram.shell(el, 'tmg', 'Time Machine', 'timemachine-sb'); box = sh.box;
      st = { phase: 'ask', r: null, fam: WU.store.get('tm-fam-' + WU.state.level, 'all'), demo: !!scr.get().demoShow, who: null };
      st.r = pickRound(); land();
      if (document.fonts && document.fonts.ready) document.fonts.ready.then(function () { if (st && st.phase !== 'spin') render(); });
      offContent = WU.on('content', refresh);
    },
    unmount: function () { clearInterval(spinT); spinT = null; bar.stop(); if (offContent) offContent(); if (sh) sh.destroy(); sh = box = st = null; },
    onKey: function (e) {
      if (sh.sb && sh.sb.onKey(e)) return true;
      if (e.code === 'Space') { e.preventDefault(); keyAction('SPACE'); return true; }
      var map = { t: 'T', y: 'Y', z: 'Z', h: 'H', p: 'P', s: 'S' }, k = map[e.key.toLowerCase()];
      if (k) { keyAction(k); return true; }
    }
  };
})();
