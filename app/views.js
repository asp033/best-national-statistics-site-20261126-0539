// Page renderers: home, one page per statistics section, and the about page.
// All content comes from data.js; every control here actually works.

import { META, SECTIONS, SECTION_DATA, KEY_INDICATORS } from './data.js';
import { barChart, lineChart, shareBars } from './charts.js';

const el = (tag, cls, text) => {
  const n = document.createElement(tag);
  if (cls) n.className = cls;
  if (text !== undefined) n.textContent = text;
  return n;
};

function statCard(item) {
  const c = el('div', 'stat');
  c.append(el('div', 'stat-label', item.label), el('div', 'stat-value', item.value));
  if (item.sub) c.append(el('div', 'stat-sub', item.sub));
  return c;
}

function sourceLine(text) {
  return el('p', 'source', '来源：' + text);
}

// ---- Home ----
export function renderHome(root) {
  const hero = el('section', 'hero');
  hero.append(
    el('p', 'hero-kicker', '新加坡 · 官方公开统计'),
    el('h1', null, '狮城统计'),
    el('p', 'hero-sub', '新加坡人口、经济、就业、物价、住房、教育、健康与交通的关键数字，一站查阅。每个数字都注明来源与年份。'),
  );
  const search = document.createElement('input');
  search.className = 'search';
  search.type = 'search';
  search.placeholder = '搜指标，例如：失业率、组屋、樟宜…';
  search.setAttribute('aria-label', '搜索指标');
  hero.append(search);
  root.append(hero);

  const grid = el('div', 'key-grid');
  for (const k of KEY_INDICATORS) {
    const a = document.createElement('a');
    a.className = 'key-card';
    a.href = '#/' + k.section;
    a.append(el('div', 'key-label', k.label), el('div', 'key-value', k.value), el('div', 'key-source', k.source));
    grid.append(a);
  }
  root.append(el('h2', null, '关键指标'), grid);

  // Section cards
  const cards = el('div', 'section-cards');
  for (const s of SECTIONS) {
    const a = document.createElement('a');
    a.className = 'section-card';
    a.href = '#/' + s.id;
    const ic = el('span', 'section-icon', s.icon);
    const tx = el('div');
    tx.append(el('div', 'section-name', s.name), el('div', 'section-blurb', s.blurb));
    a.append(ic, tx, el('span', 'section-arrow', '→'));
    cards.append(a);
  }
  root.append(el('h2', null, '按栏目浏览'), cards);

  // Sortable table of every key indicator.
  root.append(el('h2', null, '全部关键指标'));
  const tableWrap = el('div', 'table-wrap');
  const table = document.createElement('table');
  table.className = 'data-table';
  const thead = document.createElement('thead');
  const headRow = document.createElement('tr');
  const cols = [
    { key: 'label', name: '指标' },
    { key: 'value', name: '数值' },
    { key: 'sectionName', name: '栏目' },
    { key: 'source', name: '来源' },
  ];
  let sortKey = 'label', sortDir = 1;
  const rows = KEY_INDICATORS.map(k => {
    const s = SECTIONS.find(x => x.id === k.section);
    return { ...k, sectionName: s.name };
  });
  function drawTable() {
    const sorted = [...rows].sort((a, b) => {
      const av = String(a[sortKey]), bv = String(b[sortKey]);
      return av.localeCompare(bv, 'zh') * sortDir;
    });
    tbody.replaceChildren(...sorted.map(r => {
      const tr = document.createElement('tr');
      tr.append(el('td', null, r.label), el('td', 'num', r.value), el('td', null, r.sectionName), el('td', null, r.source));
      return tr;
    }));
  }
  for (const c of cols) {
    const th = document.createElement('th');
    const b = document.createElement('button');
    b.className = 'sort-btn';
    b.textContent = c.name + (sortKey === c.key ? (sortDir === 1 ? ' ↑' : ' ↓') : '');
    b.addEventListener('click', () => {
      if (sortKey === c.key) sortDir = -sortDir; else { sortKey = c.key; sortDir = 1; }
      headRow.querySelectorAll('.sort-btn').forEach((btn, i) => {
        btn.textContent = cols[i].name + (sortKey === cols[i].key ? (sortDir === 1 ? ' ↑' : ' ↓') : '');
      });
      drawTable();
    });
    th.append(b);
    headRow.append(th);
  }
  thead.append(headRow);
  const tbody = document.createElement('tbody');
  table.append(thead, tbody);
  tableWrap.append(table);
  root.append(tableWrap);
  drawTable();

  // Live search: filters the key cards and the table rows.
  search.addEventListener('input', () => {
    const q = search.value.trim().toLowerCase();
    grid.querySelectorAll('.key-card').forEach(card => {
      card.style.display = !q || card.textContent.toLowerCase().includes(q) ? '' : 'none';
    });
    tbody.querySelectorAll('tr').forEach(tr => {
      tr.style.display = !q || tr.textContent.toLowerCase().includes(q) ? '' : 'none';
    });
    cards.querySelectorAll('.section-card').forEach(card => {
      card.style.display = !q || card.textContent.toLowerCase().includes(q) ? '' : 'none';
    });
  });
  root.append(sourceLine('新加坡统计局（DOS）、贸工部（MTI）、人力部（MOM）等官方机构，2024 年。详见数据说明。'));
}

// ---- Section page ----
export function renderSection(root, id) {
  const s = SECTIONS.find(x => x.id === id);
  const d = SECTION_DATA[id];
  if (!s || !d) { root.append(el('p', null, '没有这个栏目。')); return; }
  const head = el('div', 'page-head');
  head.append(el('p', 'page-kicker', '新加坡 · ' + s.en), el('h1', null, s.name), el('p', 'page-sub', s.blurb));
  root.append(head, sourceLine(d.source));

  const grid = el('div', 'stat-grid');
  for (const c of d.cards) grid.append(statCard(c));
  root.append(grid);

  // Trend chart with a working bar/line toggle.
  const chartKey = Object.keys(d).find(k => d[k] && d[k].years && d[k].values);
  const chartData = d[chartKey];
  const chartSec = el('section', 'chart-section');
  chartSec.append(el('h2', null, chartData.title));
  const toggle = el('div', 'toggle');
  const barBtn = document.createElement('button');
  barBtn.className = 'toggle-btn active';
  barBtn.textContent = '柱状图';
  const lineBtn = document.createElement('button');
  lineBtn.className = 'toggle-btn';
  lineBtn.textContent = '折线图';
  toggle.append(barBtn, lineBtn);
  chartSec.append(toggle);
  const chartBox = el('div', 'chart-box');
  chartSec.append(chartBox);
  const draw = kind => {
    chartBox.replaceChildren(kind === 'bar' ? barChart(chartData) : lineChart(chartData));
    barBtn.classList.toggle('active', kind === 'bar');
    lineBtn.classList.toggle('active', kind === 'line');
  };
  barBtn.addEventListener('click', () => draw('bar'));
  lineBtn.addEventListener('click', () => draw('line'));
  draw('bar');
  root.append(chartSec);

  // Share / breakdown bars.
  const shareKey = Object.keys(d).find(k => d[k] && d[k].rows);
  if (shareKey) {
    const sec = el('section');
    sec.append(el('h2', null, d[shareKey].title), shareBars(d[shareKey].rows));
    root.append(sec);
  }

  // Facts.
  const facts = el('section');
  facts.append(el('h2', null, '更多数字'));
  const fgrid = el('div', 'stat-grid');
  for (const f of d.facts) fgrid.append(statCard(f));
  facts.append(fgrid);
  root.append(facts);

  // Prev / next section links.
  const idx = SECTIONS.findIndex(x => x.id === id);
  const nav = el('nav', 'pager');
  if (idx > 0) {
    const a = document.createElement('a');
    a.href = '#/' + SECTIONS[idx - 1].id;
    a.textContent = '← ' + SECTIONS[idx - 1].name;
    nav.append(a);
  }
  if (idx < SECTIONS.length - 1) {
    const a = document.createElement('a');
    a.href = '#/' + SECTIONS[idx + 1].id;
    a.textContent = SECTIONS[idx + 1].name + ' →';
    nav.append(a);
  }
  root.append(nav);
}

// ---- About / data notes ----
export function renderAbout(root) {
  root.append(el('h1', null, '数据说明'), el('p', 'page-sub', META.note));
  const list = el('ul', 'sources');
  const srcs = [
    ['新加坡统计局（DOS）', '人口、物价、国民账户。Singapore Department of Statistics, SingStat.'],
    ['新加坡贸工部（MTI）', '经济增长与产业增加值。《2024 年经济调查》。'],
    ['新加坡人力部（MOM）', '失业率、收入与就业。《劳动力市场报告 2024》。'],
    ['建屋发展局（HDB）', '自有住房率、组屋存量与转售数据。'],
    ['新加坡教育部（MOE）', '识字率、受教育年限与学历分布。'],
    ['新加坡卫生部（MOH）', '预期寿命、婴儿死亡率与医疗资源。'],
    ['陆路交通管理局（LTA）', '地铁客流与线路里程。'],
    ['新加坡旅游局（STB）与民航局（CAAS）', '访客人数与樟宜机场旅客量。'],
  ];
  for (const [name, desc] of srcs) {
    const li = document.createElement('li');
    li.append(el('strong', null, name), document.createTextNode(' — ' + desc));
    list.append(li);
  }
  root.append(el('h2', null, '数据来源'), list);
  root.append(el('h2', null, '说明'));
  const notes = el('div', 'notes');
  notes.append(
    el('p', null, '数字为官方公开统计的四舍五入值，标“约”的为约数；年份以各机构发布为准，人口为 2024 年 6 月时点数，其余多为 2024 年全年数。'),
    el('p', null, '本站为独立制作的统计一览，不属于任何政府机构，不代表官方立场；如需最权威版本，请查阅各机构官网的原始发布。'),
    el('p', null, '更新：' + META.updated + '。'),
  );
  root.append(notes);
}
