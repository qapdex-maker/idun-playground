/* Idun Playground — offline demo fallback.
 * Loads the recorded traces from traces.json and replays them without any
 * backend. Used by playground.html, diff.html and expo.html when the live
 * router is unavailable (e.g. GitHub Pages) or when the DEMO mode is active.
 */
(function () {
  'use strict';

  var cache = null;

  var PROMPTS = {
    'contoso/sustainability_summary': 'Fasse Contosos Nachhaltigkeitsstrategie und Kreislaufführung in einer Zusammenfassung zusammen.',
    'contoso/esg_check': 'Prüfe Contosos ESG-Angaben zu Emissionen, Lieferkette und Governance und markiere Lücken.',
    'contoso/web_research': 'Recherchiere aktuelle Contoso-Nachhaltigkeitsberichte und nenne positive und kritische Punkte.',
    'contoso/competitor_compare': 'Vergleiche Contoso mit einem echten Wettbewerber bei Kreislaufführung, Recyclatequote und Service-Modell.',
    'contoso/supply_chain_dashboard': 'Erstelle für Contoso ein Lieferketten-Dashboard, das Emissionsberichte automatisiert.',
    'contoso/product_passport': 'Erstelle ein Digital Product Passport für ein Contoso-Gerät mit Material-, Recyclat- und Reparaturdaten.',
    'contoso/net_zero_roadmap': 'Erstelle eine Net-Zero-Roadmap für Contoso bis 2035 mit Meilensteinen, Hebel und Risiken.',
    'contoso/stakeholder_report': 'Erstelle einen Stakeholder-Report zu Contosos Nachhaltigkeitsinitiative nach CSRD/ESRS.'
  };

  var TITLES = {
    'contoso/sustainability_summary': 'Contoso — Nachhaltigkeits-Zusammenfassung',
    'contoso/esg_check': 'Contoso — ESG-Check',
    'contoso/web_research': 'Contoso — Web-Recherche',
    'contoso/competitor_compare': 'Contoso — Wettbewerber-Vergleich',
    'contoso/supply_chain_dashboard': 'Contoso — Lieferketten-Dashboard',
    'contoso/product_passport': 'Contoso — Product Passport',
    'contoso/net_zero_roadmap': 'Contoso — Net-Zero-Roadmap',
    'contoso/stakeholder_report': 'Contoso — Stakeholder-Report'
  };

  var KEYWORDS = {
    'contoso/sustainability_summary': [
      'sustainability', 'circular economy', 'circular', 'recyclate', 'recycled',
      'recycling', 'service model', 'product-as-a-service', 'zusammenfassung',
      'nachhaltigkeit', 'kreislauf', 'recyclatequote', 'produkt-as-a-service'
    ],
    'contoso/esg_check': [
      'esg', 'emissions', 'scope 1', 'scope 2', 'scope 3', 'governance',
      'lieferkette', 'lieferanten', 'prüf', 'check', 'lücke', 'gap', 'audit'
    ],
    'contoso/web_research': [
      'recherche', 'research', 'news', 'kritik', 'positive', 'quellen',
      'sources', 'web', 'greenwashing', 'grünwash'
    ],
    'contoso/competitor_compare': [
      'vergleich', 'compare', 'competitor', 'wettbewerber', 'benchmarking', 'benchmark'
    ],
    'contoso/supply_chain_dashboard': [
      'dashboard', 'lieferkette', 'supply chain', 'emissionsbericht',
      'emissions report', 'automatis', 'erp', 'supplier portal', 'lieferantenportal'
    ],
    'contoso/product_passport': [
      'product passport', 'passport', 'produktpassport', 'produkt', 'material',
      'reparatur', 'repair', 'lifecycle', 'lebenszyklus'
    ],
    'contoso/net_zero_roadmap': [
      'roadmap', 'net-zero', 'net zero', '2035', 'meilenstein', 'milestone',
      'hebel', 'lever', 'dekarbonisierung', 'decarbonization'
    ],
    'contoso/stakeholder_report': [
      'stakeholder', 'bericht', 'report', 'csrd', 'esrs', 'materiality',
      'doppelte material'
    ]
  };

  function norm(s) {
    return String(s == null ? '' : s)
      .toLowerCase()
      .replace(/ß/g, 'ss')
      .replace(/[^a-z0-9äöü]+/g, ' ')
      .trim();
  }

  function score(key, prompt) {
    var p = norm(prompt);
    var s = 0;
    var terms = KEYWORDS[key] || [];
    for (var i = 0; i < terms.length; i++) {
      var nk = norm(terms[i]);
      if (nk && p.indexOf(nk) >= 0) s += nk.split(' ').length;
    }
    if (key === 'contoso/competitor_compare' && /(vergleich|vergleiche|vergleichen|wettbewerber|konkurrenz|compare|competitor)/.test(p)) s += 5;
    return s;
  }

  function pick(t, prompt, excludeKey) {
    var best = null;
    var bestScore = -1;
    Object.keys(t).forEach(function (key) {
      if (key === excludeKey) return;
      var s = score(key, prompt);
      if (s > bestScore) {
        best = key;
        bestScore = s;
      }
    });
    if (!best) {
      var keys = Object.keys(t);
      best = keys.filter(function (k) { return k !== excludeKey; })[0] || keys[0];
    }
    return best;
  }

  function loadTraces() {
    if (cache) return Promise.resolve(cache);
    return fetch('traces.json', { cache: 'no-store' })
      .then(function (r) {
        if (!r.ok) throw new Error('traces.json HTTP ' + r.status);
        return r.json();
      })
      .then(function (data) {
        cache = data;
        return data;
      });
  }

  function replayEntry(key, prompt) {
    return loadTraces().then(function (t) {
      var entry = t[key] || t[Object.keys(t)[0]];
      var actualKey = entry ? key : Object.keys(t)[0];
      return {
        key: actualKey,
        model: entry.model || 'demo-replay',
        steps: entry.steps || [],
        answer: entry.answer || '',
        demo: true
      };
    });
  }

  function chat(prompt, model) {
    return loadTraces().then(function (t) {
      var key = pick(t, prompt, null);
      var entry = t[key];
      return {
        key: key,
        model: model || entry.model || 'demo-replay',
        steps: entry.steps || [],
        answer: entry.answer || '',
        demo: true
      };
    });
  }

  function toolQueries(steps) {
    return (steps || []).filter(function (s) {
      return s && s.kind === 'tool' && s.query;
    }).map(function (s) { return s.query; });
  }

  function buildDiff(a, b) {
    var qa = toolQueries(a.steps);
    var qb = toolQueries(b.steps);
    var qaU = qa.filter(function (q, i, arr) { return arr.indexOf(q) === i; });
    var qbU = qb.filter(function (q, i, arr) { return arr.indexOf(q) === i; });
    var shared = qaU.filter(function (q) { return qbU.indexOf(q) >= 0; });
    var onlyA = qaU.filter(function (q) { return qbU.indexOf(q) < 0; });
    var onlyB = qbU.filter(function (q) { return qaU.indexOf(q) < 0; });
    var same = String(a.answer || '').trim().toLowerCase() === String(b.answer || '').trim().toLowerCase();
    return {
      trace_a: a.steps || [],
      trace_b: b.steps || [],
      shared_queries: shared,
      only_a: onlyA,
      only_b: onlyB,
      n_steps_a: (a.steps || []).length,
      n_steps_b: (b.steps || []).length,
      same_answer: same,
      demo: true
    };
  }

  function diff(promptA, promptB) {
    return loadTraces().then(function (t) {
      var aKey = pick(t, promptA, null);
      var bKey = pick(t, promptB, aKey);
      if (bKey === aKey && Object.keys(t).length > 1) {
        bKey = Object.keys(t).filter(function (k) { return k !== aKey; })[0];
      }
      return buildDiff(
        { key: aKey, steps: t[aKey].steps, answer: t[aKey].answer },
        { key: bKey, steps: t[bKey].steps, answer: t[bKey].answer }
      );
    });
  }

  function demos() {
    return loadTraces().then(function (t) {
      return Object.keys(t).map(function (key) {
        var entry = t[key] || {};
        return {
          pack: 'offline',
          key: key,
          title: TITLES[key] || key,
          prompt: entry.prompt || PROMPTS[key] || key,
          demo: true
        };
      });
    });
  }

  function mdTrace(t) {
    var lines = [
      '# Idun Offline-Demo',
      '',
      '**Trace:** `' + t.key + '`  ',
      '**Model:** ' + (t.model || 'demo-replay') + '  ',
      '**Steps:** ' + ((t.steps || []).length) + '',
      ''
    ];
    (t.steps || []).forEach(function (s, i) {
      if (s.kind === 'tool') {
        lines.push('## Step ' + (i + 1) + ' · ' + (s.tool || 'tool'), '', 'Query: ' + (s.query || ''), '', 'Status: ' + (s.status || ''), '');
      } else {
        lines.push('## Step ' + (i + 1) + ' · reasoning', '', s.text || '', '');
      }
    });
    lines.push('## Answer', '', t.answer || '');
    return lines.join('\n');
  }

  function mdDiff(d) {
    var lines = [
      '# Idun Offline Trace Diff',
      '',
      '- Steps A: ' + d.n_steps_a + ' | Steps B: ' + d.n_steps_b,
      '- Shared: ' + d.shared_queries.length + ' | Unique A: ' + d.only_a.length + ' | Unique B: ' + d.only_b.length,
      '',
      '## Shared',
      ...d.shared_queries.map(function (q) { return '- ' + q; }),
      '',
      '## Unique A',
      ...d.only_a.map(function (q) { return '- ' + q; }),
      '',
      '## Unique B',
      ...d.only_b.map(function (q) { return '- ' + q; }),
      ''
    ];
    return lines.join('\n');
  }

  window.IdunOffline = {
    loadTraces: loadTraces,
    chat: chat,
    replay: replayEntry,
    diff: diff,
    demos: demos,
    mdTrace: mdTrace,
    mdDiff: mdDiff
  };
})();