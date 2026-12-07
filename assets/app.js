(() => {
  'use strict';
  const $ = (s) => document.querySelector(s);
  const KEY = 'crate-demo-v1';
  const APPS = [
    { id: 'tide', name: 'Tide Clock', icon: '🌊', c: '#1f6feb', cat: 'home', size: 'feat', status: 'live', line: 'High and low tide for a made-up beach, as a slow ring that fills through the day.', tags: ['clock', 'svg'], built: 'Canvas + SVG', updated: '2 days ago', opens: 41 },
    { id: 'pantry', name: 'Pantry List', icon: '🥫', c: '#2f9e6b', cat: 'home', size: 'h2', status: 'live', line: 'What is running low, grouped by shelf, with a tap to move it onto the shopping list.', tags: ['lists'], built: 'Vanilla JS', updated: 'last week', opens: 28 },
    { id: 'star', name: 'Stargazer Notes', icon: '🔭', c: '#5b3fd6', cat: 'play', size: 'w2', status: 'beta', line: 'Log what you saw tonight and get a tiny sky map of it.', tags: ['notes', 'canvas'], built: 'Canvas', updated: 'yesterday', opens: 12 },
    { id: 'focus', name: 'Focus Dial', icon: '⏱️', c: '#e0542f', cat: 'tools', size: '', status: 'live', line: 'A chunky timer you twist like a kitchen dial.', tags: ['timer'], built: 'CSS + JS', updated: '3 weeks ago', opens: 63 },
    { id: 'trip', name: 'Trip Card', icon: '🧳', c: '#c2410c', cat: 'tools', size: '', status: 'live', line: 'One card per trip: days, packing, and the plan for each morning.', tags: ['travel'], built: 'Vanilla JS', updated: 'last month', opens: 19 },
    { id: 'plant', name: 'Plant Water', icon: '🪴', c: '#3f8f3a', cat: 'home', size: '', status: 'live', line: 'Which plant is thirsty today, with a drop to mark it watered.', tags: ['reminders'], built: 'Vanilla JS', updated: '4 days ago', opens: 35 },
    { id: 'beat', name: 'Beat Pad', icon: '🥁', c: '#d6336c', cat: 'play', size: 'h2', status: 'beta', line: 'Sixteen pads and a step sequencer that loops a little groove.', tags: ['audio'], built: 'Web Audio', updated: '5 days ago', opens: 22 },
    { id: 'wall', name: 'Wall Picker', icon: '🖼️', c: '#7c3aed', cat: 'play', size: '', status: 'live', line: 'Flip through wallpapers in the device frame before you set one.', tags: ['images'], built: 'CSS', updated: '2 weeks ago', opens: 17 },
    { id: 'recipe', name: 'Recipe Scaler', icon: '🍳', c: '#d97706', cat: 'home', size: 'w2', status: 'live', line: 'Change the servings and every amount in the recipe updates, fractions included.', tags: ['kitchen', 'math'], built: 'Vanilla JS', updated: 'last week', opens: 31 },
    { id: 'habit', name: 'Streaks', icon: '🔥', c: '#ea580c', cat: 'tools', size: '', status: 'live', line: 'Small daily habits as a row of flames that grow when you keep going.', tags: ['habits'], built: 'Vanilla JS', updated: '6 days ago', opens: 48 },
    { id: 'split', name: 'Bill Split', icon: '🧾', c: '#0d9488', cat: 'tools', size: '', status: 'live', line: 'Split a dinner bill with tip in two taps.', tags: ['money', 'math'], built: 'Vanilla JS', updated: '3 days ago', opens: 26 },
    { id: 'weather', name: 'Sky Mood', icon: '⛅', c: '#0284c7', cat: 'home', size: '', status: 'beta', line: 'Tomorrow\u2019s sky as a color swatch and one sentence, from generated forecasts.', tags: ['weather'], built: 'SVG', updated: 'today', opens: 9 }
  ];
  const PATS = [
    'repeating-linear-gradient(90deg,rgba(255,255,255,.14) 0 14px,transparent 14px 28px)',
    'radial-gradient(circle at 30% 70%,rgba(255,255,255,.25) 0 22%,transparent 23%),radial-gradient(circle at 75% 35%,rgba(0,0,0,.2) 0 16%,transparent 17%)',
    'linear-gradient(135deg,transparent 0 55%,rgba(0,0,0,.28) 55%)',
    'repeating-radial-gradient(circle at 100% 100%,rgba(255,255,255,.12) 0 10px,transparent 10px 22px)',
    'conic-gradient(from 45deg at 70% 40%,rgba(255,255,255,.2) 0 25%,transparent 25% 50%,rgba(0,0,0,.18) 50% 75%,transparent 75%)',
    'repeating-linear-gradient(45deg,rgba(0,0,0,.16) 0 8px,transparent 8px 20px)'
  ];
  const ORDER = ['tools', 'home', 'play'];
  const recs = APPS.slice().sort((a, b) => ORDER.indexOf(a.cat) - ORDER.indexOf(b.cat));
  let st = {}; try { st = JSON.parse(localStorage.getItem(KEY) || '{}') || {}; } catch (e) {}
  let cur = Math.min(Math.max(0, st.cur | 0), recs.length - 1);
  const crate = $('#crate');
  const sleeveHTML = (a, i) => `<span class="no">CR-${String(i + 1).padStart(2, '0')} · ${a.cat}</span><span class="ico" aria-hidden="true">${a.icon}</span><span><span class="ttl"></span><br><span class="tg">${a.tags.join(' / ')}</span></span>`;
  const els = recs.map((a, i) => {
    const b = document.createElement('button'); b.className = 'sleeve'; b.tabIndex = -1;
    b.style.setProperty('--c', a.c); b.style.setProperty('--pat', PATS[i % PATS.length]);
    b.innerHTML = sleeveHTML(a, i); b.querySelector('.ttl').textContent = a.name;
    b.setAttribute('aria-label', a.name);
    b.addEventListener('click', () => { if (i === cur) pull(); else go(i); });
    crate.appendChild(b); return b;
  });
  function layout() {
    els.forEach((el, i) => {
      const d = i - cur; let t, f = 'none', o = 1, z = 100 - Math.abs(d);
      if (d < 0) { t = `translateY(${36 + d * 3}px) translateZ(${40 - d * 4}px) rotateX(-80deg)`; o = 0; f = 'brightness(.6)'; z = 100 + d; }
      else if (d === 0) { t = 'translateY(-78px) translateZ(30px) rotateX(-6deg)'; }
      else { t = `translateX(${d * 16}px) translateY(${-d * 6}px) translateZ(${-d * 30}px) rotateY(-8deg)`; f = `brightness(${Math.max(.35, 1 - d * .12)})`; o = d > 6 ? 0 : 1; }
      el.style.transform = t; el.style.filter = f; el.style.opacity = o; el.style.zIndex = z;
      el.setAttribute('aria-hidden', String(d !== 0));
    });
    const a = recs[cur];
    $('#now').innerHTML = `<b></b> · ${cur + 1} of ${recs.length} · press Enter or click to pull it out`;
    $('#now b').textContent = a.name;
    document.querySelectorAll('.dividers button').forEach(b => b.classList.toggle('on', b.dataset.c === a.cat));
    try { localStorage.setItem(KEY, JSON.stringify({ cur })); } catch (e) {}
  }
  const go = (i) => { cur = (i + recs.length) % recs.length; layout(); };
  $('#prev').addEventListener('click', () => go(cur - 1));
  $('#next').addEventListener('click', () => go(cur + 1));
  crate.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowRight' || e.key === 'ArrowDown') { e.preventDefault(); go(cur + 1); }
    else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') { e.preventDefault(); go(cur - 1); }
    else if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); pull(); }
    else if (/^[a-z]$/i.test(e.key)) { const j = recs.findIndex((a, k) => k !== cur && a.name.toLowerCase().startsWith(e.key.toLowerCase())); if (j >= 0) go(j); }
  });
  let wheelT = 0;
  crate.parentElement.addEventListener('wheel', (e) => { if (Math.abs(e.deltaY) < 8 || Date.now() - wheelT < 180) return; e.preventDefault(); wheelT = Date.now(); go(cur + (e.deltaY > 0 ? 1 : -1)); }, { passive: false });
  let sx = null;
  crate.parentElement.addEventListener('touchstart', (e) => { sx = e.touches[0].clientX; }, { passive: true });
  crate.parentElement.addEventListener('touchend', (e) => { if (sx === null) return; const dx = e.changedTouches[0].clientX - sx; if (Math.abs(dx) > 40) go(cur + (dx < 0 ? 1 : -1)); sx = null; });
  document.querySelectorAll('.dividers button').forEach(b => b.addEventListener('click', () => go(recs.findIndex(a => a.cat === b.dataset.c))));
  $('#find').addEventListener('input', (e) => {
    const s = e.target.value.trim().toLowerCase(); if (!s) { $('#find-msg').textContent = ''; return; }
    const j = recs.findIndex(a => (a.name + ' ' + a.tags.join(' ')).toLowerCase().includes(s));
    if (j >= 0) { go(j); $('#find-msg').textContent = 'found: ' + recs[j].name; } else $('#find-msg').textContent = 'not in this crate';
  });
  $('#find').addEventListener('keydown', (e) => { if (e.key === 'Enter') { e.preventDefault(); pull(); } });

  // liner notes
  let opener = null;
  function pull() {
    const a = recs[cur]; opener = document.activeElement;
    const big = $('#n-sleeve'); big.style.setProperty('--c', a.c); big.style.setProperty('--pat', PATS[cur % PATS.length]);
    big.innerHTML = sleeveHTML(a, cur); big.querySelector('.ttl').textContent = a.name;
    $('#disc').style.setProperty('--c', a.c);
    $('#n-cat').textContent = `CR-${String(cur + 1).padStart(2, '0')} · ${a.cat} · ${a.status}`;
    $('#n-name').textContent = a.name; $('#n-line').textContent = a.line;
    $('#n-tracks').innerHTML = `<li>Built with <span>${a.built}</span></li><li>Last pressed <span>${a.updated}</span></li><li>Played <span>${a.opens} times this month</span></li><li>Tags <span>${a.tags.join(', ')}</span></li>`;
    $('#n-msg').textContent = '';
    const n = $('#notes'); n.hidden = false;
    n.querySelectorAll('.sleeve.big,.disc').forEach(x => { x.style.animation = 'none'; void x.offsetWidth; x.style.animation = ''; });
    setTimeout(() => $('#n-close').focus(), 0);
  }
  function putBack() { $('#notes').hidden = true; (opener && document.body.contains(opener) ? opener : crate).focus(); }
  $('#n-close').addEventListener('click', putBack);
  $('#notes').addEventListener('click', (e) => { if (e.target.id === 'notes') putBack(); });
  $('#n-play').addEventListener('click', () => { $('#n-msg').textContent = 'This crate is a demo, so the record itself isn\u2019t included.'; });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && !$('#notes').hidden) putBack();
    if (e.key === 'Tab' && !$('#notes').hidden) { const f = [$('#n-close'), $('#n-play')]; if (e.shiftKey && document.activeElement === f[0]) { e.preventDefault(); f[1].focus(); } else if (!e.shiftKey && document.activeElement === f[1]) { e.preventDefault(); f[0].focus(); } }
  });
  layout();
})();
