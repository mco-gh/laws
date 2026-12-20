// Build index.html from data/laws.mjs and build/analysis.mjs:  node build/build.mjs
import { writeFileSync } from 'node:fs';
import { laws, topics, checked } from '../data/laws.mjs';
import { analysis } from './analysis.mjs';

const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const marked = (s) => esc(s).replace(/==(.+?)==/g, '<mark>$1</mark>');
const ids = new Set(laws.map((l) => l.id));
const L = (id, text) => {
  if (!ids.has(id)) throw new Error(`No law "${id}"`);
  return `<a href="#${id}">${esc(text)}</a>`;
};
const X = (text, url) => `<a href="${esc(url)}" target="_blank" rel="noopener">${esc(text)}</a>`;
const A = analysis(L, X);

const tiers = {
  text: { name: 'Written into the law', short: 'In the text', what: 'The law itself says who gains or loses: Jews, people entitled under the Law of Return, settlers, Israelis as against Palestinian residents, or Palestinian institutions.' },
  design: { name: 'Neutral words, one target', short: 'By design', what: 'No group is named, but the trigger, the exemption or the stated purpose picks one out.' },
  effect: { name: 'Unequal in practice', short: 'In practice', what: 'The same words apply to everyone. The inequality is in who it’s used on, or who can meet its conditions.' },
};
const people = {
  citizens: 'Palestinian citizens of Israel',
  jerusalem: 'Palestinians in East Jerusalem',
  westbank: 'Palestinians in the West Bank',
  gaza: 'Palestinians in Gaza',
  refugees: 'Palestinian refugees',
};

// A bad entry should stop the build, not reach the page.
if (ids.size !== laws.length) throw new Error('Duplicate law id');
for (const l of laws) {
  if (!tiers[l.tier] || !topics.some((t) => t.id === l.topic) || !l.who.every((w) => people[w])) throw new Error(`Bad tier, topic or who: ${l.id}`);
  for (const k of ['year', 'title', 'status', 'summary', 'defence']) if (!l[k]) throw new Error(`${l.id}: missing ${k}`);
  if (!l.does.length || l.compare.length !== 2 || !l.sources.length) throw new Error(`${l.id}: incomplete`);
}

const repo = 'https://github.com/mco-gh/laws';
// A new GitHub issue with the law already filled in.
const report = (l) => `${repo}/issues/new?${new URLSearchParams({
  title: `${l.title}: `,
  body: `Law: ${l.title} (${l.year})\nhttps://mco.dev/laws/#${l.id}\n\nWhat's wrong or out of date?\n\n\nA source, if you have one:\n`,
})}`;

const year = (l) => Number(l.year.match(/\d{4}/)[0]);
const byYear = (a, b) => year(a) - year(b);
const count = (f) => laws.filter(f).length;

const law = (l) => `
        <details class="law ${l.tier}" id="${l.id}" data-tier="${l.tier}" data-topic="${l.topic}" data-who="${l.who.join(' ')}">
          <summary>
            <span class="law-year">${esc(l.year)}</span>
            <span class="law-head"><h4>${esc(l.title)}</h4><span class="law-sum">${esc(l.summary)}</span></span>
            <span class="tier">${tiers[l.tier].short}</span>
          </summary>
          <div class="law-body">
            ${l.formal ? `<p class="formal">${esc(l.formal)}</p>` : ''}
            ${l.quote ? `<figure class="statute"><blockquote><p>${marked(l.quote.text)}</p></blockquote><figcaption>${esc(l.quote.src)}</figcaption></figure>` : ''}
            <div class="prose">${l.does.map((p) => `<p>${esc(p)}</p>`).join('')}</div>
            <dl class="compare">${l.compare.map(([a, b]) => `<div><dt>${esc(a)}</dt><dd>${esc(b)}</dd></div>`).join('')}</dl>
            <dl class="facts">
              <div><dt>The case for it</dt><dd>${esc(l.defence)}</dd></div>
              ${l.courts ? `<div><dt>Courts and reviews</dt><dd>${esc(l.courts)}</dd></div>` : ''}
              <div><dt>Status</dt><dd>${esc(l.status)}.${l.statusNote ? ` ${esc(l.statusNote)}` : ''}</dd></div>
              <div><dt>Who it affects</dt><dd>${l.who.map((w) => people[w]).join(', ')}</dd></div>
            </dl>
            <div class="law-foot">
              <div class="sources"><h5>Sources</h5><ul>${l.sources.map(([t, u]) => `<li>${X(t, u)}</li>`).join('')}</ul></div>
              <div class="law-actions">
                <button type="button" class="copy" data-copy="${l.id}" hidden>Copy link</button>
                <a class="report" href="${esc(report(l))}" target="_blank" rel="noopener" aria-label="Report a problem with ${esc(l.title)}">Report a problem</a>
              </div>
            </div>
          </div>
        </details>`;

const decades = new Map();
for (const l of [...laws].sort(byYear)) {
  const d = Math.floor(year(l) / 10) * 10;
  decades.set(d, [...(decades.get(d) ?? []), l]);
}

const option = (v, t) => `<option value="${v}">${esc(t)}</option>`;
// On narrow screens each row becomes a block, so cells carry their column's name.
const table = (cls, head, rows, caption) => {
  const cells = (r) => r.map((c, i) => (i ? `<td data-label="${esc(head[i])}">${c}</td>` : `<th scope="row">${c}</th>`)).join('');
  return `<div class="table-wrap" tabindex="0" role="region" aria-label="${esc(caption)}"><table class="${cls}"><thead><tr>${head.map((h) => `<th scope="col">${esc(h)}</th>`).join('')}</tr></thead><tbody>${rows.map((r) => `<tr>${cells(r)}</tr>`).join('')}</tbody></table></div>`;
};
const reach = (w, n, t) => {
  const c = count((l) => l.topic === t.id && l.who.includes(w));
  return c ? `<a href="?topic=${t.id}&amp;who=${w}#laws" style="--s:${c}" aria-label="${c} ${c === 1 ? 'law' : 'laws'}: ${esc(n)}, ${esc(t.name)}">${c}</a>` : '<span class="none">0</span>';
};

const title = 'Unequal by Law';
const desc = `${laws.length} Israeli laws and military orders that treat Palestinians differently: what each one says, what it does, how Israel justifies it and what the courts decided.`;
const definition = '“The crime of apartheid” means inhumane acts … committed in the context of ==an institutionalized regime of systematic oppression and domination== by one racial group over any other racial group or groups and committed ==with the intention of maintaining that regime==.';

const html = `<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <link rel="canonical" href="https://mco.dev/laws/">
  <meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
  <title>${title}: Israeli laws and Palestinian rights</title>
  <meta name="description" content="${esc(desc)}">
  <meta property="og:type" content="website">
  <meta property="og:site_name" content="${title}">
  <meta property="og:title" content="${title}: Israeli laws and Palestinian rights">
  <meta property="og:description" content="${esc(desc)}">
  <meta property="og:url" content="https://mco.dev/laws/">
  <meta property="og:image" content="https://mco.dev/laws/og.png">
  <meta property="og:image:width" content="1200">
  <meta property="og:image:height" content="630">
  <meta name="twitter:card" content="summary_large_image">
  <meta name="color-scheme" content="light">
  <script>
    try { document.querySelector('meta[name="color-scheme"]').content = localStorage.getItem('laws:scheme') ?? 'light'; } catch {}
  </script>
  <meta name="theme-color" content="#f8f8f6">
  <link rel="manifest" href="./manifest.webmanifest">
  <link rel="icon" href="./icons/icon.svg" type="image/svg+xml">
  <script>if ('serviceWorker' in navigator) addEventListener('load', () => navigator.serviceWorker.register('./sw.js'));</script>
  <link rel="stylesheet" href="./styles.css">
  <script type="module" src="./app.js"></script>
</head>
<body>
  <a class="skip" href="#main">Skip to the content</a>
  <header class="topbar">
    <div class="brand-wrap">
      <a class="brand" href="./"><svg class="logo" viewBox="0 0 32 32" aria-hidden="true"><rect x="5" y="12.5" width="17" height="7" rx="1.5" class="hl"/><path d="M5 8h22M8 16h11M5 24h14"/></svg><span>${title}</span></a>
      <p class="credit">Made with ❤️ by <a href="https://mco.dev/about">Marc</a><span class="credit-links"><a class="apps-link" href="https://mco.dev/apps/"><svg viewBox="0 0 24 24" aria-hidden="true"><rect x="4" y="4" width="6.5" height="6.5" rx="1.5"/><rect x="13.5" y="4" width="6.5" height="6.5" rx="1.5"/><rect x="4" y="13.5" width="6.5" height="6.5" rx="1.5"/><rect x="13.5" y="13.5" width="6.5" height="6.5" rx="1.5"/></svg>All apps</a><a class="apps-link" href="https://mco.dev/privacy/#laws" target="_blank" rel="noopener"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3.5l7 2.6v5.4c0 4.3-2.9 7.6-7 9-4.1-1.4-7-4.7-7-9V6.1z"/></svg>Privacy</a></span></p>
    </div>
    <nav class="header-actions" aria-label="On this page">
      <a class="text-link" href="#patterns">Analysis</a>
      <a class="text-link" href="#laws">The laws</a>
      <a class="text-link" href="#apartheid">Apartheid?</a>
      <a class="text-link" href="#method">Method</a>
      <span class="icons">
      <a class="icon-btn" href="${repo}" target="_blank" rel="noopener" aria-label="Source code on GitHub" title="Source code on GitHub">
        <svg viewBox="0 0 24 24" aria-hidden="true" class="gh"><path d="M12 2.5a9.5 9.5 0 0 0-3 18.52c.48.09.65-.2.65-.46v-1.6c-2.64.57-3.2-1.27-3.2-1.27-.43-1.1-1.06-1.4-1.06-1.4-.86-.59.07-.58.07-.58.95.07 1.45.98 1.45.98.85 1.45 2.22 1.03 2.76.79.09-.62.33-1.03.6-1.27-2.11-.24-4.33-1.05-4.33-4.7 0-1.04.37-1.89.98-2.55-.1-.24-.42-1.21.09-2.52 0 0 .8-.26 2.61.97a9.1 9.1 0 0 1 4.76 0c1.81-1.23 2.6-.97 2.6-.97.52 1.31.2 2.28.1 2.52.61.66.98 1.51.98 2.55 0 3.66-2.23 4.46-4.35 4.7.34.29.65.87.65 1.76v2.6c0 .26.17.56.66.46A9.5 9.5 0 0 0 12 2.5z"/></svg>
      </a>
      <button class="icon-btn" type="button" command="show-modal" commandfor="settings" aria-label="Settings">
        <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 7h10M18 7h2M4 17h2M10 17h10M14 4.5v5M6 14.5v5"/><circle cx="16" cy="7" r="2"/><circle cx="8" cy="17" r="2"/></svg>
      </button>
      </span>
    </nav>
  </header>

  <main id="main">
    <section class="hero">
      <h1>How Israeli law treats Palestinians <mark>differently</mark></h1>
      <p class="lede">A close reading of ${laws.length} Israeli laws and military orders. Each entry covers what the law does and to whom, how Israel justifies it, and its court history if there is one. Some also quote the law itself, in translation.</p>
      <ul class="tiers">${Object.entries(tiers).map(([k, t]) => `
        <li class="${k}"><a href="?tier=${k}#laws"><span class="n">${count((l) => l.tier === k)}</span><span class="tier-name">${t.name}</span></a><p>${t.what}</p></li>`).join('')}
      </ul>
      <p class="small">Sorting the laws this way is a judgement, made one law at a time. Last checked ${checked}.</p>
    </section>

    <section aria-labelledby="people-h" id="people">
      <h2 id="people-h">Your rights depend on which group you’re in</h2>
      <p class="intro">Israel decides a great deal about the lives of everyone in this table. What it owes each of them is different.</p>
      ${table('people', ['Who you are', 'Legal status', 'Votes in Israeli national elections?', 'If accused of a crime', 'Moving around'], A.people, 'Legal position of six groups of people')}
    </section>

    <section aria-labelledby="patterns-h" id="patterns">
      <h2 id="patterns-h">Seven ways the system works</h2>
      <p class="intro">Taken one at a time, many of these laws look narrow. Read together, the same techniques keep coming back.</p>
      <div class="patterns">${A.patterns.map(([h, ps]) => `
        <article><h3>${esc(h)}</h3><div class="prose">${ps.map((p) => (Array.isArray(p) ? `<ul class="rewrites">${p.map(([a, b]) => `<li><span>${esc(a)}</span><span>${b}</span></li>`).join('')}</ul>` : `<p>${p}</p>`)).join('')}</div></article>`).join('')}
      </div>
    </section>

    <section aria-labelledby="cases-h" id="cases">
      <h2 id="cases-h">How the laws combine in one life</h2>
      <p class="intro">The people here are invented. Each step comes from a law on this page.</p>
      <div class="cases">${A.cases.map(([h, intro, steps]) => `
        <article><h3>${esc(h)}</h3><p>${esc(intro)}</p><dl>${steps.map(([k, v]) => `<div><dt>${esc(k)}</dt><dd>${v}</dd></div>`).join('')}</dl></article>`).join('')}
      </div>
    </section>

    <section aria-labelledby="time-h" id="timeline">
      <h2 id="time-h">When they were made</h2>
      <p class="intro">Dated by the earliest law in each entry. The 1950s settled land and citizenship, 1967 brought military rule, and the years since 2010 have added the most. Recent laws are better documented, so these totals describe this list and not everything the Knesset has passed.</p>
      <ol class="timeline">${[...decades].map(([d, ls]) => `
        <li><h3>${d}s <span>(${ls.length})</span></h3><ul>${ls.map((l) => `<li class="${l.tier}"><a href="#${l.id}">${esc(l.title)}</a></li>`).join('')}</ul></li>`).join('')}
      </ol>
      <p class="key">${Object.entries(tiers).map(([k, t]) => `<span class="${k}">${t.name}</span>`).join('')}</p>
    </section>

    <section aria-labelledby="reach-h" id="reach">
      <h2 id="reach-h">Which laws reach whom</h2>
      <p class="intro">How many laws on this site affect each group, by subject. Many affect more than one. Choose a number to see them.</p>
      ${table('reach', ['Group', ...topics.map((t) => t.name)], Object.entries(people).map(([w, n]) => [esc(n), ...topics.map((t) => reach(w, n, t))]), 'Number of laws affecting each group, by subject')}
    </section>

    <section aria-labelledby="laws-h" id="laws">
      <h2 id="laws-h">The laws</h2>
      <form class="filters" id="filters" role="search" hidden>
        <div class="field"><label for="q">Search the text</label><input type="search" id="q" name="q" autocomplete="off" spellcheck="false" placeholder="For example, Jerusalem"></div>
        <div class="field"><label for="topic">Subject</label><select id="topic" name="topic">${option('', 'All subjects')}${topics.map((t) => option(t.id, t.name)).join('')}</select></div>
        <div class="field"><label for="who">Who it affects</label><select id="who" name="who">${option('', 'All groups')}${Object.entries(people).map(([k, v]) => option(k, v)).join('')}</select></div>
        <div class="field"><label for="tier">How it discriminates</label><select id="tier" name="tier">${option('', 'All kinds')}${Object.entries(tiers).map(([k, t]) => option(k, t.name)).join('')}</select></div>
        <div class="filter-foot"><p id="result" role="status">${laws.length} laws</p><button type="reset" class="plain" id="clear" hidden>Clear filters</button><button type="button" class="plain" id="toggle-all">Open all</button></div>
      </form>
      ${topics.map((t) => `
      <section class="topic" aria-labelledby="t-${t.id}">
        <h3 id="t-${t.id}">${esc(t.name)}</h3>
        <p class="intro">${esc(t.intro)}</p>${laws.filter((l) => l.topic === t.id).sort(byYear).map(law).join('')}
      </section>`).join('')}
      <p id="empty" class="empty" hidden>No laws match. Try fewer filters or a different word.</p>
    </section>

    <section aria-labelledby="ap-h" id="apartheid">
      <h2 id="ap-h">Is it apartheid?</h2>
      <p class="intro">Apartheid is a crime with a legal definition, and a system doesn’t have to look like South Africa’s to meet it. Two treaties define it. Israel hasn’t joined either, though it has ratified the UN convention against racial discrimination, which also bans apartheid.</p>
      <figure class="statute wide"><blockquote><p>${marked(definition)}</p></blockquote><figcaption>${X('Rome Statute of the International Criminal Court', 'https://www.icc-cpi.int/sites/default/files/2024-05/Rome-Statute-eng.pdf')}, Article 7(2)(h)</figcaption></figure>
      <h3>Element by element</h3>
      ${table('elements', ['Element', 'The argument that it’s met', 'The argument that it isn’t'], A.elements, 'Arguments for and against each element of the definition')}
      <h3>The older treaty’s list of rights</h3>
      <p>Article II of the ${X('1973 Apartheid Convention', 'https://treaties.un.org/doc/publication/unts/volume%201015/volume-1015-i-14861-english.pdf')} lists acts that count as apartheid when their purpose is to keep one racial group dominant. The laws here bear on at least ten of the rights it protects. That shows how broad the restrictions are. It doesn’t by itself prove the purpose.</p>
      ${table('convention', ['What the convention protects', 'Laws here that bear on it'], A.convention.map(([a, b]) => [esc(a), b.join(', ')]), 'Rights in the Apartheid Convention and the laws that bear on them')}
      <h3>Who has reached a conclusion</h3>
      <dl class="verdicts">${A.verdicts.map(([a, b]) => `<div><dt>${esc(a)}</dt><dd>${b}</dd></div>`).join('')}</dl>
      <h3>What this list supports</h3>
      <p>The evidence is strongest in the West Bank. Two populations live there under one power, with separate courts, separate planning and separate political rights. Which set applies depends on who you are, and that’s written down in orders and regulations.</p>
      <p>The case is harder to make inside Israel, where Palestinian citizens vote, hold office and win some cases. Even so, ${count((l) => l.who.includes('citizens') && l.tier === 'text')} of the laws that affect those citizens draw the line in their own text. “Equal rights for all citizens” isn’t an accurate description of the statute book.</p>
      <p>Marc’s own answer is in ${X('Is Israel an apartheid state?', 'https://mco.dev/is-israel-an-apartheid-state/')}</p>
    </section>

    <section aria-labelledby="push-h" id="limits">
      <h2 id="push-h">What pushes the other way</h2>
      <p class="intro">A fair account includes the parts of the system that work against the inequality.</p>
      <ul class="plain-list">
        <li><strong>Palestinian citizens vote, and it matters.</strong> Arab-led parties won 19 of 120 seats on 27 October 2026. The minority government sworn in on 10 December ${X('relies on their support', 'https://www.ajc.org/news/israels-2026-election-what-to-know-about-gadi-eisenkots-new-government')}.</li>
        <li><strong>The Supreme Court sometimes says no.</strong> It struck down ${L('civil-wrongs', 'broad immunity for the state')} in 2006 and ${L('national-insurance', 'benefit cuts')} in 2021, and overturned ${L('section-7a', 'the 2026 party bans')}. But it has left in place far more of the laws on this page than it has struck down.</li>
        <li><strong>Some laws forbid discrimination.</strong> Even the ${L('admissions-committees', 'Admissions Committees Law')} bans rejecting people for race, religion or nationality.</li>
        <li><strong>The threats are real.</strong> Many of these laws followed attacks that killed Israeli civilians, above all the Second Intifada and 7 October 2023. That explains their timing. It doesn’t explain why so many exempt or overlook Jewish attackers.</li>
      </ul>
    </section>

    <section aria-labelledby="method-h" id="method">
      <h2 id="method-h">Method and limits</h2>
      <div class="prose">
        <p><strong>What’s included.</strong> Laws, regulations and military orders that affect Palestinians’ rights and are unequal in their words, their design or their use. A few entries cover an official policy closely tied to a law.</p>
        <p><strong>Quotations.</strong> The highlighting is this site’s. Most translations are unofficial and were made or published by Adalah. Only the original has legal force. Where a passage is quoted second-hand, the caption says so.</p>
        <p><strong>Where the facts come from.</strong> This site leans heavily on two Israeli groups: Adalah, a legal centre for Arab minority rights, and the Association for Civil Rights in Israel. Both argue these cases in court, so they’re expert and also partisan. ${X('NGO Monitor', 'https://ngo-monitor.org/reports/adalah_s_database_of_laws_imagining_racism_to_demonize_israel_/')} disputes that many of the laws on Adalah’s list are discriminatory.</p>
        <p><strong>The case for each law.</strong> Some of these are the government’s own arguments. Where none was found, the entry gives the argument supporters usually make.</p>
        <p><strong>What may be out of date.</strong> Much of the detail about military orders comes from a 2014 study. The date is given where it matters most.</p>
        <p><strong>What’s missing.</strong> ${X('Adalah’s database', 'https://www.adalah.org/en/law/index')} lists more laws than this site does. Left out are laws on NGOs, boycotts and broadcasting that also affect many other people, laws about symbols such as the flag, and policies that aren’t tied to a law, such as the cancellation of most work permits since October 2023. The conduct of the war in Gaza is outside its scope.</p>
        <p><strong>Who wrote it.</strong> It was researched and drafted with AI, and no lawyer has reviewed it. It isn’t legal advice.</p>
        <p><strong>Found a mistake?</strong> If a fact is wrong, a law has changed or something on the site doesn’t work, please ${X('report it on GitHub', `${repo}/issues/new`)}. Each law also has its own “Report a problem” link. You’ll need a free GitHub account, and reports are public.</p>
      </div>
    </section>

    <footer class="copyright"><p>© 2026 Marc Cohen</p><p>${X('Report a problem', `${repo}/issues/new`)}</p></footer>
  </main>

  <dialog id="settings" aria-labelledby="settings-title" closedby="any">
    <header class="dialog-head"><h2 id="settings-title">Settings</h2></header>
    <div class="dialog-body">
      <fieldset class="field">
        <legend>Appearance</legend>
        <div class="segmented" id="scheme">
          <label><input type="radio" name="scheme" value="light dark"><span>System</span></label>
          <label><input type="radio" name="scheme" value="light"><span>Light</span></label>
          <label><input type="radio" name="scheme" value="dark"><span>Dark</span></label>
        </div>
      </fieldset>
    </div>
    <form method="dialog" class="dialog-foot"><button class="primary-btn">Done</button></form>
  </dialog>
</body>
</html>
`;

writeFileSync(new URL('../index.html', import.meta.url), html);
console.log(`index.html: ${laws.length} laws, ${Math.round(html.length / 1024)} KB`);
