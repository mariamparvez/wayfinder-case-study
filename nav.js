/* The nav bar and the sign-up pop-up. Every page loads this one file, so the bar is always the same. */
{
const $ = (s, r = document) => r.querySelector(s);
/* Another site can load this file too: data-base on <body> says where Wayfinder lives. */
const B = document.body.dataset.base || '';
const home = !!$('#top.hero') || document.body.dataset.page === 'home', at0 = home ? '' : B + 'index.html';
/* Signed in or not, remembered on this device. The prototype always signs in as Bushra. */
let me = false; try { me = localStorage.getItem('wayfinder-user') === 'bushra'; } catch {}
const setMe = (on) => { try { on ? localStorage.setItem('wayfinder-user', 'bushra') : localStorage.removeItem('wayfinder-user'); } catch {} };
$('#nav').innerHTML = `<div class="navl">
    <a class="logo" href="${home ? '#top' : B + 'index.html'}" aria-label="Wayfinder home"><svg width="32" height="32" viewBox="0 0 38 38" aria-hidden="true"><rect class="lb" width="38" height="38" rx="11"/><path class="lw" d="M8.5 12.5 14 26.5l5-10.5 5 10.5 4.800-12.200" fill="none" stroke-width="3.400" stroke-linecap="round" stroke-linejoin="round"/><circle class="ld" cx="29.300" cy="11.300" r="4.300"/></svg><b>Wayfinder</b></a>
    <form class="search" role="search">
      <svg width="16" height="16" viewBox="0 0 22 22" aria-hidden="true"><circle cx="9.5" cy="9.500" r="6" fill="none" stroke="currentColor" stroke-width="2.200"/><path d="m14.200 14.200 4.600 4.600" stroke="currentColor" stroke-width="2.200" stroke-linecap="round"/></svg>
      <input id="find" type="search" placeholder="Search universities or courses" aria-label="Search universities or courses" role="combobox" aria-expanded="false" aria-controls="hits" aria-autocomplete="list" autocomplete="off">
      <ul id="hits" role="listbox" aria-label="Results" hidden></ul>
    </form>
  </div>
  <nav id="links" aria-label="Main"><a href="${at0}#why">Why us</a><a href="${at0}#stories">Students</a><a href="${at0}#countries">Countries</a><a href="${at0}#courses">Courses</a>${me ? "" : `<button class="onlymenu" data-login>Log in</button>`}</nav>
  <div class="navr">
    <button id="theme" class="icon" aria-label="Dark mode" aria-pressed="false"><svg class="moon" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round" aria-hidden="true"><path d="M20 14.500A8.500 8.500 0 0 1 9.500 4 8.500 8.500 0 1 0 20 14.500z"/></svg><svg class="sun" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 3v2M12 19v2M3 12h2M19 12h2M5.600 5.600 7 7M17 17l1.400 1.400M5.600 18.400 7 17M17 7l1.400-1.400"/></svg></button>
    ${me ? `<div class="me"><button id="meb" aria-expanded="false" aria-controls="mem"><img src="bushra.webp" alt="" width="32" height="32"><span>Bushra Sabreen</span><svg width="14" height="14" viewBox="0 0 14 14" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m3 5 4 4 4-4"/></svg></button><ul id="mem" hidden><li><button data-me="profile">My profile</button></li><li><a href="${B}finder.html?view=status">My status</a></li><li><button data-me="settings">Settings</button></li><li><button data-out>Log out</button></li></ul></div>` : `<button class="text" data-login>Log in</button><button class="btn sun" data-signup>Sign up</button>`}
    <button id="menu" class="icon" aria-label="Menu" aria-expanded="false" aria-controls="links"><svg width="18" height="18" viewBox="0 0 18 18" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M2 5h14M2 13h14"/></svg></button>
  </div>`;
document.body.insertAdjacentHTML('beforeend', `<dialog id="sign" aria-labelledby="sT"><button class="icon x" data-close aria-label="Close"><svg width="18" height="18" viewBox="0 0 18 18" aria-hidden="true"><path d="m4 4 10 10M14 4 4 14" stroke="currentColor" stroke-width="2.200" stroke-linecap="round"/></svg></button>
  <h2 id="sT">Ready to find your seat?</h2><p>One tap and you’re in. No forms.</p><div class="cta"><button class="btn sun" data-signup autofocus>Sign up</button><button class="btn line" data-login>Log in</button></div></dialog>`);

/* ---------- Navigation ---------- */
const nav = $('#nav'), links = $('#links');
const solid = () => nav.classList.toggle('solid', !home || scrollY > 24 || links.classList.contains('open'));
if (home) addEventListener('scroll', solid, { passive: true }); solid();
const menu = (o) => { links.classList.toggle('open', o); $('#menu').setAttribute('aria-expanded', o); solid(); };
$('#menu').onclick = () => menu(!links.classList.contains('open'));
links.onclick = () => menu(false);
const theme = () => { const d = document.documentElement.dataset.theme === 'dark'; $('#theme').setAttribute('aria-pressed', d); };
$('#theme').onclick = () => { const r = document.documentElement, d = r.dataset.theme !== 'dark'; d ? r.dataset.theme = 'dark' : delete r.dataset.theme; try { localStorage.setItem('wayfinder-theme', d ? 'dark' : 'light'); } catch {} theme(); dispatchEvent(new Event('themechange')); };
theme();

/* ---------- Search: universities and courses ---------- */
const find = $('#find'), hits = $('#hits'); let at = 0, found = [];
let all; /* read on first use, once data.js is there */
const load = () => all ||= [
  ...Object.entries(COURSES).map(([k, c]) => ({ t: c.name, s: 'Course', f: c.name + ' ' + c.titles.join(' '), u: B + 'finder.html?course=' + k })),
  ...UNIS.map((u) => ({ t: u.name, s: `${u.city}, ${PLACES[u.place].name}`, f: `${u.name} ${u.city} ${PLACES[u.place].name} ${PLACES[u.place].also}`, u: `${B}finder.html?place=${u.place}&q=${encodeURIComponent(u.name)}` })),
];
function look() {
  load();
  const q = find.value.trim().toLowerCase(); found = (q ? all.filter((x) => x.f.toLowerCase().includes(q)) : all.slice(0, 5)).slice(0, 6); at = Math.max(0, Math.min(at, found.length - 1));
  hits.hidden = false; find.setAttribute('aria-expanded', true);
  hits.innerHTML = found.map((x, i) => `<li role="option" id="h${i}" data-i="${i}" class="${i === at ? 'at' : ''}" aria-selected="${i === at}">${x.t}<small>${x.s}</small></li>`).join('') || '<li aria-disabled="true">Nothing matches that. Try another word.</li>';
  found.length ? find.setAttribute('aria-activedescendant', 'h' + at) : find.removeAttribute('aria-activedescendant');
}
const shut = () => { hits.hidden = true; find.setAttribute('aria-expanded', false); };
find.onfocus = find.oninput = () => { at = 0; look(); }; find.onblur = shut;
find.onkeydown = (e) => { if (/^Arrow(Up|Down)$/.test(e.key) && found.length) { e.preventDefault(); at = (at + (e.key === 'ArrowDown' ? 1 : found.length - 1)) % found.length; look(); } if (e.key === 'Escape') shut(); };
hits.onpointerdown = (e) => e.preventDefault();
hits.onclick = (e) => { const i = e.target.closest('[data-i]')?.dataset.i; if (i) location.href = found[i].u; };
$('.search').onsubmit = (e) => { e.preventDefault(); if (found[at]) location.href = found[at].u; };


/* ---------- Sign up and log in: both go straight to the enrolment steps ---------- */
const sign = $('#sign'), mem = $('#mem'), meb = $('#meb');
const drop = (o) => { if (mem) { mem.hidden = !o; meb.setAttribute('aria-expanded', o); } };
if (meb) { meb.onclick = () => drop(mem.hidden); $('.me').onkeydown = (e) => { if (e.key === 'Escape') { drop(false); meb.focus(); } }; }
const X = '<button class="icon x" data-close aria-label="Close"><svg width="18" height="18" viewBox="0 0 18 18" aria-hidden="true"><path d="m4 4 10 10M14 4 4 14" stroke="currentColor" stroke-width="2.200" stroke-linecap="round"/></svg></button>';
const panel = (k) => { drop(false); sign.innerHTML = X + (k === 'profile'
  ? '<div class="pf"><img src="bushra.webp" alt="" width="56" height="56"><div><h2 id="sT">Bushra Sabreen</h2><p>Chennai, India</p></div></div><dl><div><dt>Education</dt><dd>M.Tech, Computer Science</dd></div><div><dt>Marks</dt><dd>8.6 CGPA</dd></div><div><dt>Languages</dt><dd>English, Tamil, Hindi, German</dd></div></dl>'
  : `<h2 id="sT">Settings</h2><div class="set"><label><input type="checkbox" id="sd" ${document.documentElement.dataset.theme === 'dark' ? 'checked' : ''}>Dark mode</label><label><input type="checkbox" checked>Send me live updates</label></div>`);
  sign.showModal(); if ($('#sd')) $('#sd').onchange = () => $('#theme').click(); };
document.addEventListener('click', (e) => {
  const q = (s) => e.target.closest(s);
  if (q('[data-signup], [data-login]')) { setMe(true); if (sign.open) sign.close(); location.href = B + 'finder.html'; }
  if (q('[data-out]')) { setMe(false); location.href = B + 'index.html'; }
  if (q('[data-me]')) panel(q('[data-me]').dataset.me);
  if (!q('.me')) drop(false);
  if (q('[data-close]') || e.target === sign) sign.close();
  if (!q('#nav')) menu(false);
});
/* On the landing page, the pop-up shows once when someone reaches the end. Never while they are filling in the form. */
document.addEventListener('DOMContentLoaded', () => {
  const foot = home && !me && $('footer'); if (!foot) return;
  const io = new IntersectionObserver(([e]) => { if (!e.isIntersecting || $('#form')?.contains(document.activeElement)) return; io.disconnect(); sign.showModal(); }, { threshold: 0.5 });
  io.observe(foot);
});
}
