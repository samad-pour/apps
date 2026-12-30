'use strict';
const main = document.querySelector('#main');
const params = new URLSearchParams(location.search);
const appId = params.get('app');
const apps = window.APPS;
function el(tag, text, cls) { const node = document.createElement(tag); if(text) node.textContent=text; if(cls) node.className=cls; return node; }
function appURL(app, landing=false) { const p = new URLSearchParams({app:app.id}); if(landing) p.set('redirect','false'); return './?'+p; }
function icon(app) {
  const box = el('div', '', 'app-icon');
  const showSymbol = () => { box.style.backgroundColor = app.color; box.textContent = app.symbol; };
  if (!app.icon) { showSymbol(); return box; }
  const img = el('img');
  img.alt = '';
  img.width = img.height = 96;
  img.addEventListener('error', showSymbol, {once:true}); // A missing file falls back to the symbol.
  img.src = app.icon;
  box.append(img);
  return box;
}
function storeURL(app, os) { try { const u=new URL(app[os]); const host=os==='ios'?'apps.apple.com':'play.google.com'; return u.protocol==='https:' && u.hostname===host ? u.href:null; } catch {return null;} }
function platform() { const ua=navigator.userAgent; if(/Android/i.test(ua)) return 'android'; if(/iPhone|iPad|iPod/i.test(ua)||(navigator.platform==='MacIntel'&&navigator.maxTouchPoints>1)) return 'ios'; return null; }
const STORES = [
  {os:'ios', name:'the App Store', label:'Download on the App Store', badge:'assets/badges/app-store.svg', width:120, height:40},
  {os:'android', name:'Google Play', label:'Get it on Google Play', badge:'assets/badges/google-play.png', width:646, height:250}
];
// Official badge for each configured store, plain text for a store without a link.
function storeBadges(app) {
  const stores = el('div', '', 'stores');
  for (const store of STORES) {
    const url = storeURL(app, store.os);
    if (!url) { stores.append(el('span', 'Not yet on ' + store.name, 'store-unavailable')); continue; }
    const link = el('a', '', 'store-badge ' + store.os);
    link.href = url;
    const img = el('img');
    img.src = store.badge;
    img.alt = store.label + ': ' + app.name;
    img.width = store.width;
    img.height = store.height;
    link.append(img);
    stores.append(link);
  }
  return stores;
}
function home() {
  const grid = el('div', '', 'grid');
  for (const app of apps) {
    const card = el('article', '', 'card');
    const link = el('a', '', 'app-link');
    link.href = appURL(app, true);
    link.append(icon(app), el('h2', app.name), el('p', app.description, 'muted'));
    card.append(link, storeBadges(app));
    grid.append(card);
  }
  main.replaceChildren(el('h1', 'Discover my apps'), el('p', 'Choose an app to learn more or download it.', 'muted'), grid);
}
function landing(app) {
  document.title = app.name + ' | Apps';
  const back = el('a', '← All apps', 'back');
  back.href = './';
  const panel = el('section', '', 'landing');
  panel.append(icon(app), el('h1', app.name), el('p', app.description, 'muted'), storeBadges(app));
  main.replaceChildren(back, panel);
}
if(!appId){home();}else{const app=apps.find(a=>a.id===appId.toLowerCase());if(!app){main.replaceChildren(el('h1','App not found'));const back=el('a','Browse all apps');back.href='./';main.append(back);}else{landing(app);const forced=params.get('os');const os=forced==='ios'||forced==='android'?forced:platform();const url=os&&storeURL(app,os);if(params.get('redirect')!=='false'&&url){location.replace(url);}}}
