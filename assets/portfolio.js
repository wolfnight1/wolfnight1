(() => {
  'use strict';
  const data = JSON.parse(document.getElementById('project-data').textContent);
  const byId = new Map(data.map(p => [p.id,p]));
  const $ = id => document.getElementById(id);
  const feature = $('featured-project');
  const dialog = $('project-dialog');
  const cards = [...document.querySelectorAll('.project-card')];
  const filters = [...document.querySelectorAll('[data-filter]')];
  let category = 'all', current = data[0].id, opener = null;
  const visible = () => data.filter(p => category === 'all' || p.category === category);
  const makeVisual = p => {
    const box = document.createElement('div');
    box.className = 'visual';
    if (p.image) {
      const img = document.createElement('img');
      img.src = p.image; img.alt = p.alt; img.decoding = 'async';
      box.append(img);
    } else {
      box.setAttribute('role','img'); box.setAttribute('aria-label',p.alt);
      const crop = document.createElement('div'); crop.className = 'crop crop-' + p.crop;
      box.append(crop);
    }
    return box;
  };
  const setFeature = id => {
    const p = byId.get(id); if (!p) return;
    current = id;
    $('feature-media').replaceChildren(makeVisual(p));
    $('feature-type').textContent = p.type;
    $('feature-title').textContent = p.title;
    $('feature-description').textContent = p.desc;
    $('feature-stage').textContent = p.stage;
    const tags = p.tags.map(t => { const el = document.createElement('span'); el.className='tag'; el.textContent=t; return el; });
    $('feature-tags').replaceChildren(...tags);
    $('feature-open').href = '#' + p.id;
    const list = visible(), n = list.findIndex(x => x.id === id);
    $('feature-count').textContent = String(n + 1).padStart(2,'0') + ' / ' + String(list.length).padStart(2,'0');
    cards.forEach(c => c.classList.toggle('is-selected', c.id === id));
  };
  const step = delta => {
    const list = visible(), i = list.findIndex(p => p.id === current);
    if (list.length) setFeature(list[(Math.max(i,0) + delta + list.length) % list.length].id);
  };
  const setFilter = value => {
    category = value;
    filters.forEach(b => b.setAttribute('aria-pressed',String(b.dataset.filter === value)));
    cards.forEach(c => { c.hidden = value !== 'all' && c.dataset.category !== value; });
    const list = visible();
    $('index-count').textContent = list.length + (list.length === 1 ? ' project' : ' projects');
    setFeature(list.some(p => p.id === current) ? current : list[0].id);
  };
  const openProject = (id, trigger) => {
    const p = byId.get(id); if (!p) return;
    if (category !== 'all' && p.category !== category) setFilter('all');
    setFeature(id);
    if (typeof dialog.showModal !== 'function') {
      const details = document.querySelector('#' + id + ' details');
      if (details) details.open = true;
      location.hash = id; return;
    }
    opener = trigger;
    $('dialog-type').textContent = p.type;
    $('dialog-title').textContent = p.title;
    $('dialog-description').textContent = p.desc;
    $('dialog-stage').textContent = p.stage;
    $('dialog-media').replaceChildren(makeVisual(p));
    $('dialog-scope').replaceChildren(...p.scope.map(t => { const li=document.createElement('li'); li.textContent=t; return li; }));
    $('dialog-note').hidden = !p.note; $('dialog-note').textContent = p.note || '';
    const link = $('dialog-link');
    link.hidden = !p.link;
    if (p.link) { link.href=p.link; link.textContent=p.linkLabel + ' ↗'; }
    else { link.removeAttribute('href'); }
    const extra = $('dialog-extra');
    extra.replaceChildren(); extra.hidden = !p.extra;
    if (p.extra) {
      const img = document.createElement('img'); img.src=p.extra; img.alt=p.extraAlt || 'Concept illustration of the complete production line'; img.className='extra-image';
      const caption = document.createElement('p'); caption.className='caption'; caption.textContent=p.extraCaption || 'Generated concept illustration of the complete line.';
      extra.append(img,caption);
    }
    dialog.showModal(); dialog.scrollTop = 0;
  };
  filters.forEach(b => b.addEventListener('click', () => setFilter(b.dataset.filter)));
  $('previous-project').addEventListener('click', () => step(-1));
  $('next-project').addEventListener('click', () => step(1));
  feature.addEventListener('keydown', e => {
    if (e.key === 'ArrowLeft' || e.key === 'ArrowRight') { e.preventDefault(); step(e.key === 'ArrowLeft' ? -1 : 1); }
  });
  document.addEventListener('click', e => {
    const trigger = e.target.closest('[data-open]');
    if (trigger) { e.preventDefault(); openProject(trigger.dataset.open === 'current' ? current : trigger.dataset.open, trigger); }
  });
  dialog.addEventListener('close', () => { if (opener && opener.isConnected) opener.focus(); opener=null; });
  dialog.addEventListener('click', e => { if (e.target === dialog) { const r=dialog.getBoundingClientRect(); if(e.clientX<r.left || e.clientX>r.right || e.clientY<r.top || e.clientY>r.bottom) dialog.close(); } });
  const syncHash = () => { const id = decodeURIComponent(location.hash.slice(1)); if (byId.has(id)) { if(category !== 'all' && byId.get(id).category !== category) setFilter('all'); setFeature(id); } };
  window.addEventListener('hashchange', syncHash);
  const menu = $('menu-toggle'), nav = $('nav-links');
  const closeMenu = () => { menu.setAttribute('aria-expanded','false'); nav.classList.remove('is-open'); };
  menu.hidden = false;
  menu.addEventListener('click', () => { const open=menu.getAttribute('aria-expanded') !== 'true'; menu.setAttribute('aria-expanded',String(open)); nav.classList.toggle('is-open',open); });
  nav.addEventListener('click', e => { if (e.target.closest('a')) closeMenu(); });
  document.addEventListener('keydown', e => { if(e.key === 'Escape') closeMenu(); });
  const navLinks = [...nav.querySelectorAll('a[href^="#"]')];
  let ticking = false;
  const updateNav = () => {
    const y = window.scrollY + 150;
    let active = '';
    for (const a of navLinks) { const section=document.querySelector(a.getAttribute('href')); if(section && section.offsetTop <= y) active=a.getAttribute('href'); }
    navLinks.forEach(a => { if(a.getAttribute('href') === active) a.setAttribute('aria-current','location'); else a.removeAttribute('aria-current'); });
    ticking=false;
  };
  window.addEventListener('scroll', () => { if(!ticking) { ticking=true; requestAnimationFrame(updateNav); } }, {passive:true});
  document.documentElement.classList.add('js-ready');
  setFeature(current); syncHash(); updateNav();
})();