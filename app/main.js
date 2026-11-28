// Router: hash routes for the home page, each section, and the about page.
// #/            home
// #/<section>   one statistics section (population, economy, jobs, prices,
//                housing, education, health, transport)
// #/about       data notes and sources

import { SECTIONS } from './data.js';
import { renderHome, renderSection, renderAbout } from './views.js';

const root = document.getElementById('app');
const nav = document.getElementById('nav');

function navLink(id, label) {
  const a = document.createElement('a');
  a.href = '#/' + id;
  a.textContent = label;
  a.dataset.route = id;
  return a;
}

const homeLink = navLink('', '首页');
nav.append(homeLink);
for (const s of SECTIONS) nav.append(navLink(s.id, s.name));
nav.append(navLink('about', '数据说明'));

function route() {
  const hash = location.hash.replace(/^#\/?/, '');
  const [id] = hash.split('/');
  root.replaceChildren();
  if (id === '' || id === undefined) {
    renderHome(root);
  } else if (id === 'about') {
    renderAbout(root);
  } else if (SECTIONS.some(s => s.id === id)) {
    renderSection(root, id);
  } else {
    const p = document.createElement('p');
    p.textContent = '没有这个页面。';
    root.append(p);
  }
  nav.querySelectorAll('a').forEach(a => {
    a.classList.toggle('active', a.dataset.route === id);
  });
  window.scrollTo(0, 0);
}

window.addEventListener('hashchange', route);
route();
