/* =====================================================================
   DELEGATION HUB by Órbita — demo pública (portfolio)
   - Só dados fictícios no código. Cada pessoa edita a sua própria cópia, guardada
     neste browser e na sua área privada da conta Claude (ninguém mais a vê).
   - Clientes: owner/backup (cobertura), calendário mensal, documentos e manual.
   - Equipa e férias. "I'll be away": passagem de clientes, checklist Workday/Gmail/Chat
     e rascunhos no Gmail (nunca envia).
   ===================================================================== */
(() => {
  'use strict';
  const LS = 'dh-state-v1', THEME = 'dh-theme';
  const COLORS = ['#F4A3AE', '#9DB9EE', '#93D5B8', '#F5C98E', '#C4B5F4', '#F2B5D4', '#9FD8EE', '#B8C2CF', '#99D9D0', '#DCC59A'];
  const $ = s => document.querySelector(s);
  const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const uid = () => Math.random().toString(36).slice(2, 9);
  const pad = n => String(n).padStart(2, '0');
  const iso = d => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
  const today = () => iso(new Date());
  const addD = (s, n) => { const d = new Date(s + 'T12:00:00'); d.setDate(d.getDate() + n); return iso(d); };
  const dmy = s => s ? s.split('-').reverse().join('/') : '—';
  const dm = s => dmy(s).slice(0, 5);
  const diff = (a, b) => Math.round((new Date(b + 'T12:00:00') - new Date(a + 'T12:00:00')) / 864e5);
  const safeUrl = u => /^https:\/\//i.test(String(u || '').trim()) ? String(u).trim() : '';
  const host = u => { try { return new URL(u).hostname.replace(/^www\./, ''); } catch (e) { return ''; } };
  const IC = {
    sun:'<svg class="i" viewBox="0 0 24 24"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/></svg>',
    moon:'<svg class="i" viewBox="0 0 24 24"><path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z"/></svg>',
    search:'<svg class="i" viewBox="0 0 24 24"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/></svg>',
    book:'<svg class="i" viewBox="0 0 24 24"><path d="M2 4h6a4 4 0 0 1 4 4v13a3 3 0 0 0-3-3H2zM22 4h-6a4 4 0 0 0-4 4v13a3 3 0 0 1 3-3h7z"/></svg>',
    folder:'<svg class="i" viewBox="0 0 24 24"><path d="M3 7a2 2 0 0 1 2-2h4l2 2h8a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/></svg>',
    doc:'<svg class="i" viewBox="0 0 24 24"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><path d="M14 2v6h6M8 13h8M8 17h6"/></svg>',
    ticket:'<svg class="i" viewBox="0 0 24 24"><path d="M3 8a2 2 0 0 0 0 4v4a1 1 0 0 0 1 1h16a1 1 0 0 0 1-1v-4a2 2 0 0 1 0-4V5a1 1 0 0 0-1-1H4a1 1 0 0 0-1 1z"/><path d="M13 4v13" stroke-dasharray="2 2"/></svg>',
    people:'<svg class="i" viewBox="0 0 24 24"><circle cx="9" cy="8" r="3"/><circle cx="17" cy="9" r="2.5"/><path d="M3 20a6 6 0 0 1 12 0M14.5 20a4.5 4.5 0 0 1 7-3.7"/></svg>',
    link:'<svg class="i" viewBox="0 0 24 24"><path d="M10 13a5 5 0 0 0 7 0l3-3a5 5 0 0 0-7-7l-1 1"/><path d="M14 11a5 5 0 0 0-7 0l-3 3a5 5 0 0 0 7 7l1-1"/></svg>',
  };

  /* ---------- clientes (clientes fictícios para a demo) ---------- */
  const CLIENTS = ['Client A','Client B','Client C','Client D','Client E','Client F','Client G','Client H','Client I','Client J','Client K','Client L'];
  const CAL = {'Client A':[['L','Monthly close of on-calls and interventions']], 'Client C':[[25,'Monthly timesheet validation']], 'Client E':[[1,'Overtime report to client manager']], 'Client B':[[19,'Consultants submit timesheets, on-calls and overtime'],[22,'Manager approves timesheets'],[4,'On-call and overtime email to each subsidiary']]};
  /* demo: example owners/backups so every coverage status is visible */
  const DEMO_COVER = [['m1','m2'],['m1','m3'],['m2','m1'],['m2','m4'],['m3','m5'],['m3',''],['m4','m6'],['m4','m1'],['m5','m3'],['m5',''],['m6','m2'],['','']];
  function realClients(){ return CLIENTS.map((name, i) => { const [owner, backup] = DEMO_COVER[i] || ['','']; const slug = name.toLowerCase().replace(/\s+/g,'-'); return {id:'c' + uid(), name, owner, backup, manual: owner ? 'https://example.com/manuals/' + slug : '', drive: owner ? 'https://example.com/drive/' + slug : '', cal:(CAL[name] || []).map(([day, label]) => ({id:uid(), day, label})), docs:[]}; }); }
  /* ---------- People Operations (do Operations Hub) ---------- */
  const SD = id => 'https://example.com/service-desk/' + id;
  function seedPO(){ const R = (name, sub, url, info) => ({id:uid(), name, sub, url, info});
    return { open:false, tab:'res', edit:false,
      res:[ R('T&M Consultants Sheet 2026','Consultants overview','https://example.com/docs/1','T&M consultants tracking sheet: client, People Ops, dates, end of project.'),
        R('Template - Simulador para Revisão 2026 V3','Salary review simulator','https://example.com/docs/2','Simulation template for the salary review.'),
        R('Career & Development Plan | Template','Career plan template','https://example.com/docs/3','Official template for consultants\' career and development plans.'),
        R('People Ops Manual','Processes, rules & links','https://example.com/docs/4','Complete People Ops manual: onboarding, check-ins, performance review, career plan, IC, timesheets, templates.') ],
      tick:[ R('New Hiring & Contracts','Contract updates',SD(8000224320),'Work contracts, amendments and contract cessations.'), R('Onboarding','Integration requests',SD(8000225809),'New hire integration workflows and arrival preparation.'),
        R('Offboarding','Exit workflows',SD(8000224323),'Employee exit procedures and asset handover.'), R('Career & Performance','Growth & reviews',SD(8000225404),'Performance reviews, appraisals and career growth.'),
        R('New Hiring: Providers','Contractors & external vendors',SD(8000227409),'Contractor onboarding, service agreements and partner forms.'), R('Equipments','Hardware & assets',SD(8000224138),'Hardware requests, laptop replacements and peripherals.'),
        R('Personal Data & Docs','Declarations & certs',SD(8000224789),'Work certificates, declarations and personal data updates.') ] }; }
  const PROCS = [
    ['Salary Review','Salary review proposals within the team budget',['Check the consultant\'s current package and salary band','Simulate the increase with the salary review simulator','Propose the new package; above budget or out of band needs a reason','Send the proposal to your manager by email and wait for written approval','Tell the consultant in the review meeting, together with the career plan','Record the compensation change in Workday']],
    ['IC / Ações Proativas','When a consultant leaves a project or looks for a new one',['Open the IC ticket in the Service Desk (IC only)','Ask the consultant to update Whoz and the CV','Fill in the IC form: context, motivations, profile, admin info','Add the consultant to the IC\'s List / Seeking new opportunities','Email the delivery team: "IC | Name | Job" with the profile highlights','Update the T&M sheet and follow up weekly']],
    ['Career & Development Plan','Individual plan for the next cycle',['Collect ID, rank, job and client','Make sure Whoz and the CV are up to date','Add the client feedback from the performance review','Use the AI Career Coach to choose the path and trainings','Fill in the template: SMART goals and training with dates','Email the plan to the consultant and follow up every two weeks']]];
  /* ---------- equipa e férias de exemplo (fictícias) ---------- */
  function seed(){
    const t = today();
    const team = [1,2,3,4,5,6].map(n => ['m' + n, 'People Ops ' + n, `people.ops.${n}@example.com`]).map(([id, name, email]) => ({id, name, email, allow:25}));
    return { v:1, clientsV:2, teamV:2, po:seedPO(), me:'m1', theme:null, open:[],
      team,
      vac:[ {id:uid(), who:'m3', type:'holiday', start:addD(t, 4), end:addD(t, 12)}, {id:uid(), who:'m1', type:'holiday', start:addD(t, 18), end:addD(t, 25)}, {id:uid(), who:'m5', type:'holiday', start:addD(t, -2), end:addD(t, 3)},
        {id:uid(), who:'m2', type:'training', start:addD(t, 9), end:addD(t, 10)}, {id:uid(), who:'m4', type:'half', start:addD(t, 6), end:addD(t, 6)}, {id:uid(), who:'m6', type:'absence', start:addD(t, 14), end:addD(t, 15)} ],
      clients:realClients(),
      away:{from:addD(t, 18), to:addD(t, 25), bk:{}, chk:{}, open:null, text:''} };
  }

  /* ---------- estado e gravação ---------- */
  let S; try { S = JSON.parse(localStorage.getItem(LS)); } catch (e) {}
  if(!S || S.v !== 1) S = seed();
  if(!S.po) S.po = seedPO();
  if(S.teamV !== 2){ const OLD = ['You (demo)','Beatriz Antunes','Carla Moreira','Daniela Freitas','Filipa Rocha','Helena Matos'];
    S.team.forEach(m => { const i = OLD.indexOf(m.name); if(i >= 0){ m.name = 'People Ops ' + (i + 1); m.email = `people.ops.${i + 1}@example.com`; } if(m.allow == null) m.allow = 25; });
    S.vac.forEach(v => { if(!v.type) v.type = 'holiday'; }); S.teamV = 2; }
  if(S.clientsV !== 2){ S.clients = realClients(); S.open = []; S.clientsV = 2; }
  let cloud = null, cloudT = 0, cloudBusy = false, cloudAgain = false, ui = {tab:'clients', q:'', drawer:false};
  function save(){ try { localStorage.setItem(LS, JSON.stringify(S)); } catch (e) {} clearTimeout(cloudT); cloudT = setTimeout(push, 1200); }
  async function push(){ if(!cloud) return; if(cloudBusy){ cloudAgain = true; return; } cloudBusy = true;
    try { await cloud.set({json:JSON.stringify(S), at:Date.now()}); } catch (e) { /* fica neste browser */ }
    cloudBusy = false; if(cloudAgain){ cloudAgain = false; push(); } }
  (async () => { try {
    if(!window.claude || !claude.use) return;
    const db = await claude.use('db'), user = await claude.use('user'); if(!db || !user) return;
    const id = await user.id(); if(!id) return;
    cloud = db.collection('data/users/' + id).doc('delegation-hub');
    const snap = await cloud.get(), d = snap && snap.exists !== false && (typeof snap.data === 'function' ? snap.data() : null);
    if(d && d.json){ const next = JSON.parse(d.json); if(next && next.v === 1){ if(!next.po) next.po = seedPO(); if(next.teamV !== 2){ const keep = S; S = next; (function(){  if(S.teamV !== 2){ const OLD = ['You (demo)','Beatriz Antunes','Carla Moreira','Daniela Freitas','Filipa Rocha','Helena Matos'];     S.team.forEach(m => { const i = OLD.indexOf(m.name); if(i >= 0){ m.name = 'People Ops ' + (i + 1); m.email = `people.ops.${i + 1}@example.com`; } if(m.allow == null) m.allow = 25; });     S.vac.forEach(v => { if(!v.type) v.type = 'holiday'; }); S.teamV = 2; } })(); S = keep; } if(next.clientsV !== 2){ next.clients = realClients(); next.open = []; next.clientsV = 2; } S = next; try { localStorage.setItem(LS, d.json); } catch (e) {} render(); } }
    else push();
  } catch (e) { /* sem nuvem: funciona com este browser */ } })();

  /* ---------- férias: feriados nacionais (PT) e dias úteis ---------- */
  const VT = [['holiday','Holiday','#9ADBBE'],['half','Half day','#CFEFDF'],['training','Training','#A9C4F2'],['absence','Absence','#F6CB8F']];
  const vt = k => VT.find(x => x[0] === k) || VT[0];
  const HOLC = {};
  function easter(y){ const a = y % 19, b = Math.floor(y / 100), c = y % 100, d = Math.floor(b / 4), e = b % 4, f = Math.floor((b + 8) / 25), g = Math.floor((b - f + 1) / 3), h = (19 * a + b - d - g + 15) % 30, i = Math.floor(c / 4), k = c % 4, l = (32 + 2 * e + 2 * i - h - k) % 7, m = Math.floor((a + 11 * h + 22 * l) / 451), mo = Math.floor((h + l - 7 * m + 114) / 31), da = ((h + l - 7 * m + 114) % 31) + 1; return `${y}-${pad(mo)}-${pad(da)}`; }
  function hols(y){ if(HOLC[y]) return HOLC[y]; const H = {}, e = easter(y);
    [['01-01','New Year'],['04-25','Freedom Day'],['05-01','Labour Day'],['06-10','Portugal Day'],['08-15','Assumption'],['10-05','Republic Day'],['11-01',"All Saints' Day"],['12-01','Restoration of Independence'],['12-08','Immaculate Conception'],['12-25','Christmas']].forEach(([md, n]) => H[y + '-' + md] = n);
    H[addD(e, -2)] = 'Good Friday'; H[e] = 'Easter'; H[addD(e, 60)] = 'Corpus Christi'; return HOLC[y] = H; }
  const hol = d => hols(+d.slice(0, 4))[d] || '';
  const dow = d => new Date(d + 'T12:00:00').getDay();
  const workday = d => dow(d) % 6 !== 0 && !hol(d);
  function vDays(v, y){ let n = 0; for(let d = v.start; d <= v.end; d = addD(d, 1)){ if(y && +d.slice(0, 4) !== y) continue; if(workday(d)) n++; } return v.type === 'half' ? Math.min(n, 1) * 0.5 : n; }
  const used = (id, y) => S.vac.filter(v => v.who === id && (v.type === 'holiday' || v.type === 'half')).reduce((a, v) => a + vDays(v, y), 0);
  const initials = n => { const w = String(n).replace(/[^\p{L}\p{N}\s]/gu, '').split(/\s+/).filter(Boolean); const last = w[w.length - 1] || ''; return (/^\d+$/.test(last) && w.length > 1 ? w[0][0] + last : w.map(x => x[0]).slice(0, 2).join('')).toUpperCase(); };
  const fmtN = n => String(Math.round(n * 10) / 10);

  /* ---------- lógica ---------- */
  const M = id => S.team.find(m => m.id === id);
  const first = id => { const m = M(id); return m ? m.name.split(' ')[0] : '—'; };
  const vacOf = id => S.vac.filter(v => v.who === id);
  const awayOn = (id, day) => vacOf(id).some(v => v.type !== 'training' && v.start <= day && day <= v.end);
  const nextAway = id => { const t = today(); return vacOf(id).filter(v => v.end >= t && diff(t, v.start) <= 30).sort((a, b) => a.start.localeCompare(b.start))[0]; };
  function coverage(c){
    const t = today();
    if(!c.owner) return {k:'none', t:'No owner', tip:'Choose who manages this client'};
    if(!c.backup) return {k:'nobk', t:'No backup', tip:'Nobody covers this client when the owner is away'};
    if(awayOn(c.owner, t) && awayOn(c.backup, t)) return {k:'gap', t:'Nobody covering', tip:'Owner and backup are both away today'};
    if(awayOn(c.owner, t)) return {k:'bk', t:first(c.backup) + ' covering', tip:'Owner is away today; the backup covers'};
    const na = nextAway(c.owner);
    if(na && vacOf(c.backup).some(v => v.start <= na.end && na.start <= v.end)) return {k:'gap', t:'Gap ahead', tip:'Owner and backup are away at the same time soon'};
    return {k:'ok', t:'Covered', tip:'Owner and backup set, no overlapping holidays'};
  }
  function nextOcc(day){ const t = new Date(today() + 'T12:00:00');
    for(let k = 0; k < 3; k++){ const y = t.getFullYear(), m = t.getMonth() + k, last = new Date(y, m + 1, 0).getDate();
      const d = day === 'L' ? last : Math.min(+day, last), dt = iso(new Date(y, m, d)); if(dt >= today()) return dt; }
    return today(); }
  const inLbl = n => n === 0 ? 'today' : n === 1 ? 'tomorrow' : `in ${n} days`;
  const dayLbl = d => d === 'L' ? 'Last day' : 'Day ' + d;
  const mine = () => S.clients.filter(c => c.owner === S.me);
  const backOn = to => { let d = addD(to, 1); while([0, 6].includes(new Date(d + 'T12:00:00').getDay())) d = addD(d, 1); return d; };

  /* ---------- render ---------- */
  function render(){
    document.documentElement.dataset.theme = S.theme || (matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');
    $('#themeBtn').innerHTML = document.documentElement.dataset.theme === 'dark' ? IC.sun : IC.moon;
    const me = M(S.me) || S.team[0], ini = initials;
    $('#profBtn').innerHTML = `<span class="pt"><b>${esc(me.name)}</b><small>${esc(me.email || '')}</small></span><span class="pav">${esc(ini(me.name))}</span><span class="pch" aria-hidden="true"></span>`;
    $('#profBtn').setAttribute('aria-label', 'Profile: ' + me.name);
    const qi = $('#q'); if(qi && qi.value !== ui.q) qi.value = ui.q;
    const focusId = document.activeElement && document.activeElement.id, sel = focusId && document.activeElement.selectionStart;
    const allOpen = S.clients.length && S.clients.every(c => S.open.includes(c.id));
    $('#app').innerHTML = `
      <div class="head"><div><div class="eyebrow">All Hubs</div><h1>${IC.book}Delegation Hub</h1><p>Links, documents and each client's manual, in one place for the whole team.</p>
        <p class="note">The team and holidays are examples: rename them in your profile menu. Everything you change is saved only for you. <button type="button" data-a="reset">Reset</button></p></div>
        <div class="btns"><button class="btn" type="button" data-a="c-new">+ Client</button><button class="btn" type="button" data-a="all" aria-pressed="${!!allOpen}">${allOpen ? '✕ Collapse all' : '↔ Expand all'}</button></div></div>
      ${vTeam()}${vClients()}`;
    if(focusId){ const el = document.getElementById(focusId); if(el){ el.focus(); try { if(sel != null) el.setSelectionRange(sel, sel); } catch (e) {} } }
    if(ui.drawer) drawer();
    const g = document.getElementById('holGrid'); if(g){ if(ui.holX != null && ui.scrolled) g.scrollLeft = ui.holX; else { const t = today(); if(t.startsWith(String(ui.year))){ g.scrollLeft = Math.max(0, diff(ui.year + '-01-01', t) * Math.round(22 * ui.scale) - 120); } ui.scrolled = true; } g.onscroll = () => { ui.holX = g.scrollLeft; }; }
    langPill(); if(window.dhI18n) dhI18n();
  }
  function profMenu(open){ const m = $('#profMenu'), b = $('#profBtn'); if(!open){ m.hidden = true; b.setAttribute('aria-expanded', 'false'); return; }
    m.innerHTML = `<div class="mh">Switch profile</div>${S.team.map(x => `<button type="button" role="menuitemradio" aria-checked="${x.id === S.me}" class="${x.id === S.me ? 'on' : ''}" data-a="me" data-m="${x.id}">${esc(x.name)}</button>`).join('')}<hr><button type="button" role="menuitem" data-a="team">Manage team…</button><button type="button" role="menuitem" data-a="reset">Reset</button>`;
    m.hidden = false; b.setAttribute('aria-expanded', 'true'); const f = m.querySelector('button.on') || m.querySelector('button'); if(f) f.focus(); if(window.dhI18n) dhI18n(); }
  function teamDrawer(){ const L = $('#layer'); ui.ret = document.activeElement; ui.book = 'team'; const t = today();
    L.innerHTML = `<div class="scrim" data-a="bk-close"></div><aside class="drawer" role="dialog" aria-modal="true" aria-labelledby="tmT" style="width:min(520px,100%)">
      <div class="dh"><h2 id="tmT">Team</h2><button class="x" type="button" data-a="bk-close" aria-label="Close">×</button></div>
      <div class="db"><p class="empty" style="margin:0">The People Ops who own and cover clients. Rename them to your team.</p>
        <ul class="people">${S.team.map(m => { const n = S.clients.filter(c => c.owner === m.id).length, b = S.clients.filter(c => c.backup === m.id).length;
          return `<li><span class="pn"><b>${esc(m.name)}${m.id === S.me ? ' <span class="tag">you</span>' : ''}</b><small>${esc(m.email || 'no email')} · owner of ${n} · backup for ${b}</small></span>
            ${awayOn(m.id, t) ? '<span class="tag now">Away today</span>' : ''}<button class="btn sm ghost" type="button" data-a="m-edit" data-m="${m.id}">Edit</button><button class="x" type="button" data-a="m-del" data-m="${m.id}" aria-label="Remove ${esc(m.name)}" ${S.team.length < 2 ? 'disabled' : ''}>×</button></li>`; }).join('')}</ul>
        <div class="inline"><input class="field" id="mName" placeholder="Name" aria-label="Name"><input class="field" id="mMail" type="email" placeholder="Email" aria-label="Email"><button class="btn" type="button" data-a="m-add">+ Add</button></div></div></aside>`;
    L.classList.add('on'); L.setAttribute('aria-hidden', 'false'); const f = $('#mName'); if(f) f.focus(); if(window.dhI18n) dhI18n(); }
  function vClients(){
    const all = S.clients, k = {own:0, ok:0, nobk:0, gap:0}; all.forEach(c => { const v = coverage(c); if(c.owner) k.own++; if(v.k === 'ok' || v.k === 'bk') k.ok++; if(v.k === 'nobk') k.nobk++; if(v.k === 'gap') k.gap++; });
    const q = ui.q.trim().toLowerCase(), list = all.filter(c => !q || c.name.toLowerCase().includes(q)).sort((a, b) => (b.owner === S.me) - (a.owner === S.me) || a.name.localeCompare(b.name));
    return poHtml() + `<div class="strip">
        <span class="stat"><b>${k.own}</b> of ${all.length} with an owner</span><span class="stat ok"><b>${k.ok}</b> covered</span>
        ${k.nobk ? `<span class="stat warn"><b>${k.nobk}</b> without backup</span>` : ''}${k.gap ? `<span class="stat bad"><b>${k.gap}</b> coverage gap${k.gap > 1 ? 's' : ''}</span>` : ''}
        <span class="sp"></span><button class="btn primary" type="button" data-a="away">🌴 I'll be away</button></div>
      <div class="eyebrow po-lbl"><i class="po-dot"></i>Clients</div>
      ${list.length ? `<div class="list">${list.map(clientHtml).join('')}</div>` : `<p class="empty">${q ? 'No client matches your search.' : 'No clients yet. Add the first one.'}</p>`}`;
  }
  function clientHtml(c){
    const i = S.clients.indexOf(c), open = S.open.includes(c.id), v = coverage(c), col = COLORS[i % COLORS.length];
    const cal = c.cal.map(x => ({...x, next:nextOcc(x.day)})).sort((a, b) => a.next.localeCompare(b.next)), t = today(), nx = cal[0];
    const opt = (sel, ex) => `<option value="">—</option>` + S.team.filter(m => m.id !== ex).map(m => `<option value="${esc(m.id)}" ${m.id === sel ? 'selected' : ''}>${esc(m.name)}</option>`).join('');
    const na = c.owner && nextAway(c.owner), bkOut = na && c.backup && vacOf(c.backup).some(x => x.start <= na.end && na.start <= x.end);
    const dotC = {ok:'#22A060', bk:'#E0A100', gap:'#E5484D'}[v.k] || 'var(--muted)';
    const days = ['L', ...Array.from({length:31}, (_, n) => n + 1)];
    return `<article class="client ${open ? 'open' : ''}" style="--c:${col}">
      <button class="ch" type="button" data-a="toggle" data-c="${c.id}" aria-expanded="${open}"><span class="av" aria-hidden="true">${esc(c.name.trim().slice(0, 2).toUpperCase())}</span>
        <span class="ct"><b>${esc(c.name)}</b><small>${c.owner ? 'Owner ' + esc(M(c.owner) ? M(c.owner).name : '—') : 'No owner yet'}${c.docs.length ? ' · ' + c.docs.length + ' document' + (c.docs.length > 1 ? 's' : '') : ''}</small></span>
        <span class="badge b-${v.k}" title="${esc(v.tip)}">${esc(v.t)}</span><span class="chev" aria-hidden="true"></span></button>
      ${open ? `<div class="cb">
        ${na ? `<div class="away-note ${bkOut || !c.backup ? 'warn' : ''}">🌴 ${esc(first(c.owner))} away ${dmy(na.start)} → ${dmy(na.end)} · ${!c.backup ? '<b>no backup chosen</b>' : bkOut ? `<b>${esc(first(c.backup))} is away too</b>` : esc(first(c.backup)) + ' covers'}</div>` : ''}
        <details class="sec" data-sec="${c.id}" ${S.secOpen && S.secOpen[c.id] ? 'open' : ''}>
          <summary><span class="t">Coverage &amp; calendar</span><span class="m"><span class="dot" style="background:${dotC}"></span>${esc(v.t)}${nx ? ` · Next ${dm(nx.next)}` : ''}</span><span class="chev" aria-hidden="true"></span></summary>
          <div class="sec-b">
            <div class="box"><h3>Coverage</h3><p class="h">Who manages this client and who covers when they're away</p>
              <div class="row2"><label class="lab">Owner<select class="field" data-f="owner" data-c="${c.id}">${opt(c.owner, '')}</select></label>
              <label class="lab">Backup<select class="field" data-f="backup" data-c="${c.id}">${opt(c.backup, c.owner)}</select></label></div></div>
            <div class="box"><h3>Monthly calendar</h3><p class="h">What happens every month, so whoever covers knows what's coming</p>
              ${cal.length ? `<ul class="cal">${cal.map(x => { const n = diff(t, x.next); return `<li class="${n <= 7 ? 'soon' : ''}"><span class="d">${esc(dayLbl(x.day))}</span><span>${esc(x.label)}</span><span class="w">${dmy(x.next)} · ${inLbl(n)}</span><button class="x" type="button" data-a="cal-del" data-c="${c.id}" data-i="${x.id}" aria-label="Remove ${esc(x.label)}">×</button></li>`; }).join('')}</ul>` : '<p class="empty">No monthly dates yet.</p>'}
              <div class="add"><select class="field" id="day_${c.id}" aria-label="Day of the month">${days.map(d => `<option value="${d}">${d === 'L' ? 'Last day' : 'Day ' + d}</option>`).join('')}</select>
                <input class="field" id="lbl_${c.id}" placeholder="e.g. Send the on-call report" aria-label="What happens"><button class="btn sm" type="button" data-a="cal-add" data-c="${c.id}">+ Add</button></div></div>
          </div></details>
        <div><div class="gh"><b>Essentials</b><small>The core links every client has</small></div><div class="tiles">
          ${tile(c, 'manual', IC.book, 'Client manual', 'Contacts, processes and handover', 'Paste the manual link')}
          ${tile(c, 'drive', IC.folder, 'Drive folder', 'Client documents', 'Paste the folder link')}</div></div>
        <div><div class="gh"><b>Client documents</b><small>Processes, contacts, templates…</small></div><div class="tiles">
          ${c.docs.map(d => `<div class="tile"><span class="ti">${IC.link}</span><a class="tt" href="${esc(safeUrl(d.url) || '#')}" target="_blank" rel="noopener noreferrer" style="color:inherit;text-decoration:none"><b>${esc(d.name)}</b><small>${esc(host(d.url))}</small></a>
            <span class="tools"><button type="button" data-a="doc-edit" data-c="${c.id}" data-i="${d.id}" aria-label="Edit ${esc(d.name)}" title="Edit">✎</button><button type="button" data-a="doc-del" data-c="${c.id}" data-i="${d.id}" aria-label="Delete ${esc(d.name)}" title="Delete">🗑</button></span></div>`).join('')}
          <button class="tile empty" type="button" data-a="doc-new" data-c="${c.id}"><span class="ti">+</span><span class="tt"><b>Add document</b><small>Name and https link</small></span></button></div></div>
        <div class="c-foot"><button class="btn sm ghost" type="button" data-a="c-ren" data-c="${c.id}">Rename</button><button class="btn sm ghost danger" type="button" data-a="c-del" data-c="${c.id}">Delete client</button></div>
      </div>` : ''}</article>`;
  }
  function poHtml(){
    const P = S.po, n = P.res.length, t = P.tick.length;
    const tabs = [['res','📁 Resources',n],['tick','🎫 Tickets',t],['proc','⚙️ Processes',PROCS.length]];
    const tileP = (x, kind) => `<div class="tile"><span class="ti">${kind === 'tick' ? IC.ticket : IC.doc}</span><a class="tt" href="${esc(safeUrl(x.url) || '#')}" target="_blank" rel="noopener noreferrer" style="color:inherit;text-decoration:none"><b>${esc(x.name)}</b><small>${esc(x.sub || host(x.url))}</small></a>
      <span class="tools">${P.edit ? `<button type="button" data-a="po-edit" data-k="${kind}" data-i="${x.id}" aria-label="Edit ${esc(x.name)}" title="Edit">✎</button><button type="button" data-a="po-del" data-k="${kind}" data-i="${x.id}" aria-label="Delete ${esc(x.name)}" title="Delete">🗑</button>` : x.info ? `<button type="button" data-a="po-info" data-k="${kind}" data-i="${x.id}" aria-label="About ${esc(x.name)}" title="${esc(x.info)}">i</button>` : ''}</span></div>`;
    const body = P.tab === 'proc'
      ? `<div class="procs">${PROCS.map(([name, sub, steps]) => `<details class="sec"><summary><span class="t">${esc(name)}</span><span class="m">${esc(sub)}</span><span class="chev" aria-hidden="true"></span></summary><ol class="proc-steps">${steps.map(x => `<li>${esc(x)}</li>`).join('')}</ol></details>`).join('')}</div>`
      : `<div class="tiles">${P[P.tab].map(x => tileP(x, P.tab)).join('')}${P.edit ? `<button class="tile empty" type="button" data-a="po-new" data-k="${P.tab}"><span class="ti">+</span><span class="tt"><b>Add ${P.tab === 'tick' ? 'ticket' : 'document'}</b><small>Name and https link</small></span></button>` : ''}</div>`;
    return `<div class="eyebrow po-lbl"><i class="po-dot"></i>From the Operations Hub</div>
    <section class="po ${P.open ? 'open' : ''}" aria-label="People Operations">
      <button class="po-h" type="button" data-a="po-toggle" aria-expanded="${P.open}"><span class="po-ic" aria-hidden="true">${IC.people}</span><span class="ct"><b>People Operations</b><small>Internal requests, employee services &amp; operational support</small></span><span class="badge po-count">${n} Resources + ${t} Tickets</span><span class="chev" aria-hidden="true"></span></button>
      ${P.open ? `<div class="po-b"><div class="po-bar"><div class="tabs po-tabs" role="tablist" aria-label="People Operations">${tabs.map(([k, l, c]) => `<button type="button" role="tab" aria-selected="${P.tab === k}" data-a="po-tab" data-k="${k}">${l} <span class="po-n">${c}</span></button>`).join('')}</div>
        ${P.tab !== 'proc' ? `<button class="btn sm" type="button" data-a="po-editmode" aria-pressed="${P.edit}">${P.edit ? '✓ Done' : '✎ Update documents'}</button>` : ''}</div>${body}</div>` : ''}
    </section>`;
  }
  function tile(c, k, ic, title, sub, empty){
    const u = safeUrl(c[k]);
    return u ? `<div class="tile"><span class="ti">${ic}</span><a class="tt" href="${esc(u)}" target="_blank" rel="noopener noreferrer" style="color:inherit;text-decoration:none"><b>${title}</b><small>${esc(host(u)) || sub}</small></a><span class="tools"><button type="button" data-a="ess-edit" data-c="${c.id}" data-k="${k}" aria-label="Change ${title} link" title="Change link">✎</button></span></div>`
      : `<button class="tile empty" type="button" data-a="ess-edit" data-c="${c.id}" data-k="${k}"><span class="ti">${ic}</span><span class="tt"><b>${title}</b><small>${empty}</small></span><span aria-hidden="true">+</span></button>`;
  }
  function vTeam(){
    const t = today(); ui.year = ui.year || new Date().getFullYear(); ui.scale = ui.scale || 1;
    const y = ui.year, ppd = Math.round(22 * ui.scale), rs = y + '-01-01', re = (y + 1) + '-01-01', N = diff(rs, re), W = N * ppd;
    const x = d => diff(rs, d) * ppd, LETTER = ['S','M','T','W','T','F','S'];
    const outToday = S.team.filter(m => awayOn(m.id, t)).map(m => m.name);
    const off = {}; S.vac.forEach(v => { if(v.type === 'training') return; for(let d = v.start; d <= v.end; d = addD(d, 1)) if(workday(d)) (off[d] = off[d] || new Set()).add(v.who); });
    const days = []; for(let i = 0; i < N; i++) days.push(addD(rs, i));
    const months = []; days.forEach((d, i) => { if(d.endsWith('-01')) months.push({i, d}); });
    const MN = ['January','February','March','April','May','June','July','August','September','October','November','December'];
    const bg = days.map((d, i) => { const h = hol(d), we = dow(d) % 6 === 0; return h ? `<i class="hd-h" style="left:${i * ppd}px;width:${ppd}px" title="${esc(dmy(d) + ' · ' + h)}"></i>` : we ? `<i class="hd-w" style="left:${i * ppd}px;width:${ppd}px"></i>` : ''; }).join('') + (t.startsWith(String(y)) ? `<i class="hd-t" style="left:${x(t) + ppd / 2}px"></i>` : '');
    const hc = S.holClosed;
    return `<section class="card hol ${hc ? 'closed' : ''}" aria-labelledby="hHol">
      <div class="hol-h"><button class="tg" type="button" data-a="hol-toggle" aria-expanded="${!hc}"><span class="tri" aria-hidden="true">▾</span><h2 id="hHol">Team holidays</h2></button><span class="hol-s">${outToday.length ? esc(outToday.join(', ')) + ' out today' : 'Nobody out today'}</span><span style="flex:1"></span>
        <div class="hol-y"><button class="icon-btn" type="button" data-a="y-prev" aria-label="Previous year">‹</button><b>${y}</b><button class="icon-btn" type="button" data-a="y-next" aria-label="Next year">›</button></div>
        <div class="hol-y"><button class="icon-btn" type="button" data-a="z-out" aria-label="Zoom out">−</button><button class="icon-btn" type="button" data-a="z-in" aria-label="Zoom in">+</button></div>
        <button class="btn primary" type="button" data-a="book">+ Book holiday</button></div>
      ${hc ? '' : `<div class="hol-lg" aria-hidden="true">${VT.map(([, l, c]) => `<span><i style="background:${c}"></i>${l}</span>`).join('')}<span><i class="lg-h"></i>Public holiday</span><span><i class="lg-w"></i>Weekend</span><span><i style="background:#F4A3AE"></i>2+ people out</span></div>
      <div class="hol-grid" id="holGrid">
        <div class="hg-row hg-head"><div class="hg-l"><span>Team</span><span>Days</span></div><div class="hg-tr" style="width:${W}px">${months.map((m, k) => `<span class="hg-m" style="left:${m.i * ppd}px;width:${((months[k + 1] ? months[k + 1].i : N) - m.i) * ppd}px">${MN[+m.d.slice(5, 7) - 1]} ${y}</span>`).join('')}</div></div>
        <div class="hg-row hg-days"><div class="hg-l"><span>Days</span></div><div class="hg-tr" style="width:${W}px">${bg}${days.map((d, i) => `<span class="hg-d ${d === t ? 'today' : ''}" style="left:${i * ppd}px;width:${ppd}px">${ppd >= 16 ? `<small>${LETTER[dow(d)]}</small>` : ''}${ppd >= 12 ? +d.slice(8) : ''}</span>`).join('')}</div></div>
        <div class="hg-row hg-off"><div class="hg-l"><span>People out</span></div><div class="hg-tr" style="width:${W}px">${bg}${Object.entries(off).filter(([d]) => d.startsWith(String(y))).map(([d, set]) => `<span class="hg-o ${set.size > 1 ? 'many' : ''}" style="left:${x(d)}px;width:${ppd}px" title="${esc(dmy(d) + ': ' + [...set].map(id => M(id) ? M(id).name : '').join(', '))}">${set.size}</span>`).join('')}</div></div>
        ${S.team.map(m => { const u = used(m.id, y), ini = initials(m.name);
          return `<div class="hg-row"><div class="hg-l"><span class="hg-p"><span class="pa" aria-hidden="true">${esc(ini)}</span><b>${esc(m.name)}</b></span><button class="hg-n" type="button" data-a="allow" data-m="${m.id}" title="Holiday days used / per year (click to change)">${fmtN(u)}/${fmtN(m.allow || 25)}</button><button class="hg-add" type="button" data-a="book" data-m="${m.id}" aria-label="Book holiday for ${esc(m.name)}">+</button></div>
          <div class="hg-tr" style="width:${W}px">${bg}${S.vac.filter(v => v.who === m.id && v.end >= rs && v.start < re).map(v => { const st = v.start < rs ? rs : v.start, en = v.end >= re ? addD(re, -1) : v.end, T = vt(v.type);
            return `<button class="hg-bar" type="button" data-a="v-edit" data-i="${v.id}" style="left:${x(st) + 1}px;width:${(diff(st, en) + 1) * ppd - 2}px;background:${T[2]}" title="${esc(T[1] + ' · ' + dmy(v.start) + ' → ' + dmy(v.end) + (v.note ? ' · ' + v.note : ''))}"><span>${(diff(st, en) + 1) * ppd > 60 ? esc(T[1]) : ''}</span></button>`; }).join('')}</div></div>`; }).join('')}
      </div>`}</section>`;
  }
  function bookDrawer(v, who){
    const L = $('#layer'), isNew = !v; v = v || {who:who || S.me, type:'holiday', start:addD(today(), 7), end:addD(today(), 11), note:''};
    ui.ret = document.activeElement; ui.book = v.id || 'new';
    L.innerHTML = `<div class="scrim" data-a="bk-close"></div><aside class="drawer" role="dialog" aria-modal="true" aria-labelledby="bkT" style="width:min(460px,100%)">
      <div class="dh"><h2 id="bkT">${isNew ? 'Book holiday' : 'Edit absence'}</h2><button class="x" type="button" data-a="bk-close" aria-label="Close">×</button></div>
      <div class="db"><label class="lab">Who<select class="field" id="bkWho">${S.team.map(m => `<option value="${esc(m.id)}" ${m.id === v.who ? 'selected' : ''}>${esc(m.name)}</option>`).join('')}</select></label>
        <label class="lab">Type<select class="field" id="bkType">${VT.map(([k, l]) => `<option value="${k}" ${k === v.type ? 'selected' : ''}>${l}</option>`).join('')}</select></label>
        <div class="row2"><label class="lab">From<input class="field" type="date" id="bkFrom" value="${v.start}"></label><label class="lab">To<input class="field" type="date" id="bkTo" value="${v.end}"></label></div>
        <label class="lab">Note (optional)<input class="field" id="bkNote" value="${esc(v.note || '')}" placeholder="e.g. Christmas"></label>
        <p class="empty" id="bkInfo"></p></div>
      <div class="df">${isNew ? '' : `<button class="btn danger" type="button" data-a="bk-del" data-i="${v.id}" style="margin-right:auto">Delete</button>`}<button class="btn" type="button" data-a="bk-close">Cancel</button><button class="btn primary" type="button" data-a="bk-save" data-i="${v.id || ''}">${isNew ? 'Book' : 'Save'}</button></div></aside>`;
    L.classList.add('on'); L.setAttribute('aria-hidden', 'false'); bkInfo(); $('#bkWho').focus(); if(window.dhI18n) dhI18n();
  }
  function bkInfo(){ const f = $('#bkFrom'), t = $('#bkTo'), el = $('#bkInfo'); if(!f || !el) return; if(!f.value || !t.value || t.value < f.value){ el.textContent = 'Choose an end date on or after the start date.'; return; }
    const n = vDays({start:f.value, end:t.value, type:$('#bkType').value}); el.textContent = `${fmtN(n)} working day${n === 1 ? '' : 's'} (weekends and public holidays don't count).`; }
  function closeBook(){ ui.book = null; const L = $('#layer'); L.classList.remove('on'); L.setAttribute('aria-hidden', 'true'); L.innerHTML = ''; if(ui.ret && ui.ret.isConnected) ui.ret.focus(); }

  /* ---------- "I'll be away" ---------- */
  const A = () => S.away || (S.away = {from:addD(today(), 7), to:addD(today(), 14), bk:{}, chk:{}, open:null, text:''});
  function handover(){
    const a = A(), me = M(S.me) || {name:''}, by = {};
    mine().forEach(c => { const b = a.bk[c.id] || c.backup; if(b){ (by[b] = by[b] || []).push(c); } });
    return Object.entries(by).map(([b, cls]) => ({to:b, text:`Olá ${first(b)},\n\nVou estar de férias de ${dmy(a.from)} a ${dmy(a.to)}. Durante este período ficas a acompanhar:\n\n${cls.map(c => { const cal = c.cal.map(x => ({...x, next:nextOcc(x.day)})).filter(x => x.next >= a.from && x.next <= a.to);
      return `• ${c.name}${cal.length ? '\n' + cal.map(x => `   – ${dmy(x.next)}: ${x.label}`).join('\n') : ''}${safeUrl(c.manual) ? '\n   – Manual: ' + c.manual : ''}${safeUrl(c.drive) ? '\n   – Pasta: ' + c.drive : ''}`; }).join('\n')}\n\nSe precisares de alguma coisa antes, diz-me.\n\nObrigada,\n${me.name}`}));
  }
  const ooo = () => { const a = A(), cov = {}; mine().forEach(c => { const b = a.bk[c.id] || c.backup; if(b) (cov[b] = cov[b] || []).push(c.name); });
    const who = Object.entries(cov).map(([b, cls]) => `• ${cls.join(', ')}: ${M(b).name}${M(b).email ? ' (' + M(b).email + ')' : ''}`).join('\n') || '• the People Ops team';
    const me = (M(S.me) || {}).name || '', ret = dm(backOn(a.to));
    return `Olá,\n\nEstou de férias de ${dm(a.from)} a ${dm(a.to)}, com acesso limitado ao email. Para assuntos urgentes, por favor contacte:\n${who}\n\nResponderei assim que regressar, a ${ret}.\n\nObrigada,\n${me}\n\n—\n\nHello,\n\nI'm on holiday from ${dm(a.from)} to ${dm(a.to)} with limited access to email. For anything urgent, please contact:\n${who}\n\nI'll reply when I'm back on ${ret}.\n\nThank you,\n${me}`; };
  function drawer(){
    const ae = document.activeElement, fk = ae && ae.closest && ae.closest('#layer') ? (ae.id ? '#' + ae.id : ae.dataset.bk ? `[data-bk="${ae.dataset.bk}"]` : ae.dataset.chk ? `[data-chk="${ae.dataset.chk}"]` : '') : '';
    const L = $('#layer'), a = A(), my = mine(), ck = a.chk || {}, mainBk = (() => { const n = {}; my.forEach(c => { const b = a.bk[c.id] || c.backup; if(b) n[b] = (n[b] || 0) + 1; }); return Object.entries(n).sort((x, y) => y[1] - x[1])[0]; })();
    const bkName = mainBk ? M(mainBk[0]).name : 'your backup';
    const warn = my.filter(c => { const b = a.bk[c.id] || c.backup; return !b || vacOf(b).some(v => v.start <= a.to && a.from <= v.end); });
    const firstOpen = ['wd', 'gm', 'gc'].find(k => !ck[k]), openK = a.open != null ? a.open : firstOpen, done = ['wd', 'gm', 'gc'].filter(k => ck[k]).length;
    const step = (k, n, title, body, link, ltxt, extra) => `<li><details class="step ${ck[k] ? 'done' : ''}" data-step="${k}" ${openK === k ? 'open' : ''}><summary><span class="n" aria-hidden="true">${ck[k] ? '✓' : n}</span><b>${title}</b><span class="chev" aria-hidden="true"></span></summary>
      <div class="sb"><div>${body}</div>${extra || ''}<div class="sa"><a class="btn sm" href="${link}" target="_blank" rel="noopener noreferrer">${ltxt} ↗</a></div>
      <label class="chk"><input type="checkbox" data-chk="${k}" ${ck[k] ? 'checked' : ''}> Done</label></div></details></li>`;
    const hv = handover();
    L.innerHTML = `<div class="scrim" data-a="close"></div><aside class="drawer" role="dialog" aria-modal="true" aria-labelledby="dTitle">
      <div class="dh"><h2 id="dTitle">🌴 I'll be away</h2><button class="x" type="button" data-a="close" aria-label="Close">×</button></div>
      <div class="db">
        <div class="row2"><label class="lab">From<input class="field" type="date" id="aFrom" value="${a.from}"></label><label class="lab">To<input class="field" type="date" id="aTo" value="${a.to}"></label></div>
        <div><div class="gh"><b>Your clients</b><small>${my.length} · choose who covers each one</small></div>
          ${my.length ? `<div style="display:flex;flex-direction:column;gap:6px">${my.map(c => `<div class="cl-row"><span><b>${esc(c.name)}</b></span><select class="field" data-bk="${c.id}" aria-label="Backup for ${esc(c.name)}"><option value="">—</option>${S.team.filter(m => m.id !== S.me).map(m => `<option value="${esc(m.id)}" ${(a.bk[c.id] || c.backup) === m.id ? 'selected' : ''}>${esc(m.name)}${vacOf(m.id).some(v => v.start <= a.to && a.from <= v.end) ? ' (away too)' : ''}</option>`).join('')}</select></div>`).join('')}</div>` : '<p class="empty">You don\'t own any client. Pick yourself as owner in a client first.</p>'}</div>
        ${warn.length ? `<div class="warnbox">⚠ ${warn.map(c => esc(c.name)).join(', ')}: no backup, or the backup is away at the same time.</div>` : ''}
        <div><div class="gh"><b>Before you leave</b><small>${done}/3 done</small></div><ol class="steps">
          ${step('wd', 1, 'Workday · delegate to your backup', `Search <b>“My Delegations”</b> → <b>Manage Delegations</b>. Delegate to <b>${esc(bkName)}</b> from <b>${dmy(a.from)}</b> to <b>${dmy(a.to)}</b> for inbox tasks and approvals.`, 'https://www.myworkday.com/', 'Open Workday')}
          ${step('gm', 2, 'Gmail · vacation responder', `Settings › General › <b>Vacation responder</b>: turn it on from <b>${dmy(a.from)}</b> to <b>${dmy(a.to)}</b>, paste the message below and <b>Save changes</b>.`, 'https://mail.google.com/mail/u/0/#settings/general', 'Open Gmail settings',
            `<textarea class="field" id="oooTxt" rows="8" aria-label="Vacation responder message">${esc(ooo())}</textarea><div class="sa"><button class="btn sm" type="button" data-a="copy" data-t="oooTxt">Copy message</button></div>`)}
          ${step('gc', 3, 'Google Chat · status', `Click your status → <b>Set as away</b> → <b>Add a status</b> with the text below, cleared on <b>${dmy(backOn(a.to))}</b>.`, 'https://chat.google.com/', 'Open Google Chat',
            `<input class="field" id="chatTxt" value="${esc('🌴 Away until ' + dm(a.to) + ' · Urgent: ' + (mainBk ? first(mainBk[0]) : 'People Ops team'))}" aria-label="Chat status"><div class="sa"><button class="btn sm" type="button" data-a="copy" data-t="chatTxt">Copy status</button></div>`)}
        </ol></div>
        ${hv.length ? `<div><div class="gh"><b>Handover emails</b><small>One draft per backup · you can edit them</small></div>${hv.map(h => `<label class="lab" style="margin-bottom:10px">To ${esc(M(h.to).name)}<textarea class="field" rows="7" data-hv="${h.to}">${esc(h.text)}</textarea></label>`).join('')}</div>` : ''}
      </div>
      <div class="df"><button class="btn" type="button" data-a="close">Close</button><button class="btn primary" type="button" data-a="drafts" ${hv.length ? '' : 'disabled'}>Create Gmail drafts</button></div></aside>`;
    L.classList.add('on'); L.setAttribute('aria-hidden', 'false');
    if(fk){ const f = L.querySelector(fk); if(f) f.focus(); }
    if(window.dhI18n) dhI18n();
  }
  function openDrawer(){ ui.drawer = true; ui.ret = document.activeElement; drawer(); const f = $('#aFrom'); if(f) f.focus(); }
  function closeDrawer(){ ui.drawer = false; const L = $('#layer'); L.classList.remove('on'); L.setAttribute('aria-hidden', 'true'); L.innerHTML = ''; if(ui.ret && ui.ret.isConnected) ui.ret.focus(); }
  async function drafts(){
    const a = A(), items = [...document.querySelectorAll('[data-hv]')].map(t => ({to:M(t.dataset.hv), body:t.value})).filter(x => x.to);
    const subject = `Passagem de clientes · ${dm(a.from)} a ${dm(a.to)}`;
    let mcp = null; try { mcp = window.claude && claude.use ? await claude.use('mcp') : null; } catch (e) {}
    if(!mcp){ items.forEach(x => window.open(`mailto:${encodeURIComponent(x.to.email || '')}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(x.body)}`, '_blank')); toast('Opened in your email app'); return; }
    let ok = 0, fail = 0;
    for(const x of items){ try { await mcp.callTool('Gmail', 'create_draft', {to:x.to.email ? [x.to.email] : [], subject, body:x.body}); ok++; } catch (e) { fail++; } }
    toast(fail ? `${ok} draft${ok === 1 ? '' : 's'} created, ${fail} failed. Check the Gmail permission.` : `${ok} draft${ok === 1 ? '' : 's'} saved in Gmail. Nothing was sent.`);
  }

  /* ---------- língua: English / Français ---------- */
  const FLAG = {
    en:'<svg viewBox="0 0 60 60" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><rect width="60" height="60" fill="#012169"/><path d="M0 0l60 60M60 0L0 60" stroke="#fff" stroke-width="12"/><path d="M0 0l60 60M60 0L0 60" stroke="#C8102E" stroke-width="5"/><path d="M30 0v60M0 30h60" stroke="#fff" stroke-width="18"/><path d="M30 0v60M0 30h60" stroke="#C8102E" stroke-width="10"/></svg>',
    fr:'<svg viewBox="0 0 60 60" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><rect width="20" height="60" fill="#002395"/><rect x="20" width="20" height="60" fill="#fff"/><rect x="40" width="20" height="60" fill="#ED2939"/></svg>' };
  const LANGS = [['en','English'],['fr','Français']];
  const lang = () => (S.lang === 'fr' ? 'fr' : 'en');
  function langPill(){ const c = lang(), n = LANGS.find(l => l[0] === c), el = $('#langPill'); const open = el.querySelector('.lang-menu') && !el.querySelector('.lang-menu').hidden; if(open) return;
    el.innerHTML = `<div class="lang-wrap" data-noi18n><button class="lang-btn" type="button" data-a="lang-open" aria-haspopup="menu" aria-expanded="false" aria-label="Language: ${n[1]}"><span class="lang-flag">${FLAG[c]}</span><span>${n[1]}</span></button>
      <div class="lang-menu" role="menu" hidden>${LANGS.map(([k, l]) => `<button class="lang-opt ${k === c ? 'on' : ''}" type="button" role="menuitemradio" aria-checked="${k === c}" data-a="lang" data-l="${k}"><span class="lang-flag">${FLAG[k]}</span>${l}</button>`).join('')}</div></div>`; }
  function setLang(k){ S.lang = k; save(); document.documentElement.lang = k; const m = document.querySelector('.lang-menu'); if(m) m.hidden = true; if(k === 'en'){ render(); } else render(); }
  // Tradução para francês: frases fixas da interface (os nomes dos clientes e o que a pessoa escreve não mudam)
  const FR = {"All Hubs":"Tous les hubs","Delegation Hub":"Delegation Hub","Links, documents and each client's manual, in one place for the whole team.":"Liens, documents et manuel de chaque client, au même endroit pour toute l'équipe.","Reset":"Réinitialiser","+ Client":"+ Client","↔ Expand all":"↔ Tout déplier","✕ Collapse all":"✕ Tout replier","Team holidays":"Congés de l'équipe","Nobody out today":"Personne absent aujourd'hui","+ Book holiday":"+ Réserver un congé","Holiday":"Congé","Half day":"Demi-journée","Training":"Formation","Absence":"Absence","Public holiday":"Jour férié","Weekend":"Week-end","2+ people out":"2+ personnes absentes","Team":"Équipe","Days":"Jours","People out":"Absents","From the Operations Hub":"Depuis l'Operations Hub","People Operations":"People Operations","Internal requests, employee services & operational support":"Demandes internes, services aux employés et support opérationnel","📁 Resources":"📁 Ressources","🎫 Tickets":"🎫 Tickets","⚙️ Processes":"⚙️ Processus","✎ Update documents":"✎ Mettre à jour les documents","✓ Done":"✓ Terminé","Clients":"Clients","🌴 I'll be away":"🌴 Je serai absent(e)","covered":"couverts","Covered":"Couvert","No backup":"Pas de remplaçant","No owner":"Pas de responsable","Gap ahead":"Trou à venir","Nobody covering":"Personne ne couvre","No owner yet":"Pas encore de responsable","Coverage & calendar":"Couverture et calendrier","Coverage":"Couverture","Who manages this client and who covers when they're away":"Qui gère ce client et qui le couvre en cas d'absence","Owner":"Responsable","Backup":"Remplaçant","Monthly calendar":"Calendrier mensuel","What happens every month, so whoever covers knows what's coming":"Ce qui se passe chaque mois, pour que le remplaçant sache ce qui arrive","No monthly dates yet.":"Pas encore de dates mensuelles.","+ Add":"+ Ajouter","Last day":"Dernier jour","Essentials":"Essentiels","The core links every client has":"Les liens de base de chaque client","Client manual":"Manuel du client","Contacts, processes and handover":"Contacts, processus et passation","Paste the manual link":"Collez le lien du manuel","Drive folder":"Dossier Drive","Client documents":"Documents du client","Paste the folder link":"Collez le lien du dossier","Processes, contacts, templates…":"Processus, contacts, modèles…","Add document":"Ajouter un document","Name and https link":"Nom et lien https","Rename":"Renommer","Delete client":"Supprimer le client","Switch profile":"Changer de profil","Manage team…":"Gérer l'équipe…","I'll be away":"Je serai absent(e)","From":"Du","To":"Au","Your clients":"Vos clients","Before you leave":"Avant de partir","Workday · delegate to your backup":"Workday · déléguer au remplaçant","Gmail · vacation responder":"Gmail · réponse automatique","Google Chat · status":"Google Chat · statut","Open Workday ↗":"Ouvrir Workday ↗","Open Gmail settings ↗":"Ouvrir les paramètres Gmail ↗","Open Google Chat ↗":"Ouvrir Google Chat ↗","Copy message":"Copier le message","Copy status":"Copier le statut","Done":"Fait","Handover emails":"E-mails de passation","Close":"Fermer","Create Gmail drafts":"Créer des brouillons Gmail","Book holiday":"Réserver un congé","Edit absence":"Modifier l'absence","Who":"Qui","Type":"Type","Note (optional)":"Note (facultatif)","Cancel":"Annuler","Book":"Réserver","Save":"Enregistrer","Delete":"Supprimer","Edit":"Modifier","Search clients…":"Rechercher des clients…","No client matches your search.":"Aucun client ne correspond à votre recherche.","Name":"Nom","Email":"E-mail","The team and holidays are examples: rename them in your profile menu. Everything you change is saved only for you.":"L'équipe et les congés sont des exemples : renommez-les dans le menu du profil. Tout ce que vous modifiez est enregistré uniquement pour vous.","Holiday booked":"Congé réservé","Absence updated":"Absence mise à jour","Absence deleted":"Absence supprimée","Undo":"Annuler","Copied":"Copié"};
  const FRP = [[/^(\d+) of (\d+) with an owner$/, '$1 sur $2 avec un responsable'],[/^(\d+) without backup$/, '$1 sans remplaçant'],[/^(\d+) coverage gaps?$/, '$1 trou(s) de couverture'],[/^(.+) out today$/, '$1 absent(e)s aujourd\'hui'],[/^(\d+) Resources \+ (\d+) Tickets$/, '$1 ressources + $2 tickets'],[/^Owner (.+)$/, 'Responsable $1'],[/^Day (\d+)$/, 'Jour $1'],[/^in (\d+) days$/, 'dans $1 jours'],[/^(.+) covering$/, '$1 couvre']];
  window.dhI18n = function(){ if(lang() !== 'fr') return; const root = document.body;
    const walk = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, {acceptNode:n => n.parentElement && !n.parentElement.closest('textarea,script,style,[data-noi18n],.cal span:nth-child(2),.ct b,.tt b,.hg-p b') ? NodeFilter.FILTER_ACCEPT : NodeFilter.FILTER_REJECT});
    const nodes = []; while(walk.nextNode()) nodes.push(walk.currentNode);
    nodes.forEach(n => { const t = n.nodeValue.trim(); if(!t) return; let r = FR[t]; if(r == null) for(const [re, rep] of FRP){ if(re.test(t)){ r = t.replace(re, rep); break; } } if(r != null && r !== t) n.nodeValue = n.nodeValue.replace(t, r); });
    root.querySelectorAll('[placeholder]').forEach(el => { const t = el.getAttribute('placeholder'); if(FR[t]) el.setAttribute('placeholder', FR[t]); }); };
  /* ---------- toast com anular ---------- */
  let toastT = 0;
  function toast(msg, undo){ const t = $('#toast'); t.innerHTML = `<span>${esc(msg)}</span>${undo ? '<button type="button">Undo</button>' : ''}`; if(window.dhI18n) setTimeout(dhI18n, 0); t.classList.add('on');
    if(undo) t.querySelector('button').onclick = () => { undo(); t.classList.remove('on'); };
    clearTimeout(toastT); toastT = setTimeout(() => t.classList.remove('on'), undo ? 7000 : 3500); }
  const snapshot = () => JSON.stringify(S), restore = j => () => { S = JSON.parse(j); save(); render(); };
  const askUrl = (msg, cur) => { const v = prompt(msg, cur || 'https://'); if(v == null) return null; const u = safeUrl(v); if(v.trim() && !u){ toast('Use a link that starts with https://'); return null; } return u; };

  /* ---------- eventos ---------- */
  document.addEventListener('click', e => {
    const tab = e.target.closest('[data-tab]'); if(tab){ ui.tab = tab.dataset.tab; render(); return; }
    const el = e.target.closest('[data-a]'); if(!el) return;
    const a = el.dataset.a, c = S.clients.find(x => x.id === el.dataset.c);
    if(a.startsWith('po-')){ const P = S.po, k = el.dataset.k, list = k && P[k], it = list && Array.isArray(list) ? list.find(x => x.id === el.dataset.i) : null;
      if(a === 'po-toggle'){ P.open = !P.open; }
      else if(a === 'po-tab'){ P.tab = k; }
      else if(a === 'po-editmode'){ P.edit = !P.edit; }
      else if(a === 'po-info'){ toast(it.info); return; }
      else if(a === 'po-new'){ const name = prompt('Name'); if(!name || !name.trim()) return; const u = askUrl('Link (https://…)'); if(!u) return; const sub = prompt('Subtitle (optional)', '') || ''; P[k].push({id:uid(), name:name.trim(), sub:sub.trim(), url:u, info:''}); }
      else if(a === 'po-edit'){ const name = prompt('Name', it.name); if(name == null) return; const u = askUrl('Link (https://…)', it.url); if(u == null) return; const sub = prompt('Subtitle (optional)', it.sub || ''); it.name = name.trim() || it.name; it.url = u || it.url; if(sub != null) it.sub = sub.trim(); }
      else if(a === 'po-del'){ const j = snapshot(); P[k] = P[k].filter(x => x.id !== it.id); save(); render(); toast(`${it.name} deleted`, restore(j)); return; }
      save(); render(); return; }
    if(a === 'all'){ const all = S.clients.every(c => S.open.includes(c.id)); S.open = all ? [] : S.clients.map(c => c.id); save(); render(); return; }
    if(a === 'hol-toggle'){ S.holClosed = !S.holClosed; save(); render(); return; }
    if(a === 'me'){ S.me = el.dataset.m; profMenu(false); save(); render(); $('#profBtn').focus(); return; }
    if(a === 'team'){ profMenu(false); teamDrawer(); return; }
    if(a === 'lang'){ setLang(el.dataset.l); return; }
    if(a === 'lang-open'){ const w = el.closest('.lang-wrap'), m = w.querySelector('.lang-menu'); m.hidden = !m.hidden; el.setAttribute('aria-expanded', String(!m.hidden)); if(!m.hidden) m.querySelector('.lang-opt').focus(); return; }
    if(a === 'y-prev' || a === 'y-next'){ ui.year += a === 'y-next' ? 1 : -1; ui.scrolled = false; render(); return; }
    if(a === 'z-in' || a === 'z-out'){ ui.scale = Math.max(0.4, Math.min(2, (ui.scale || 1) * (a === 'z-in' ? 1.25 : 0.8))); ui.scrolled = false; render(); return; }
    if(a === 'book'){ bookDrawer(null, el.dataset.m); return; }
    if(a === 'v-edit'){ bookDrawer(S.vac.find(v => v.id === el.dataset.i)); return; }
    if(a === 'bk-close'){ closeBook(); return; }
    if(a === 'bk-save'){ const f = $('#bkFrom').value, t = $('#bkTo').value; if(!f || !t || t < f){ bkInfo(); $('#bkTo').focus(); return; }
      const rec = {who:$('#bkWho').value, type:$('#bkType').value, start:f, end:$('#bkType').value === 'half' ? f : t, note:$('#bkNote').value.trim()};
      const ex = S.vac.find(v => v.id === el.dataset.i); if(ex) Object.assign(ex, rec); else S.vac.push({id:uid(), ...rec}); save(); closeBook(); render(); toast(ex ? 'Absence updated' : 'Holiday booked'); return; }
    if(a === 'bk-del'){ const j = snapshot(); S.vac = S.vac.filter(v => v.id !== el.dataset.i); save(); closeBook(); render(); toast('Absence deleted', restore(j)); return; }
    if(a === 'allow'){ const m = M(el.dataset.m), v = prompt(`Holiday days per year for ${m.name}`, m.allow || 25); if(v == null) return; const n = parseFloat(String(v).replace(',', '.')); if(!(n >= 0 && n <= 60)){ toast('Use a number between 0 and 60'); return; } m.allow = n; save(); render(); return; }
    if(a === 'm-edit'){ const m = M(el.dataset.m), n = prompt('Name', m.name); if(n == null) return; const e2 = prompt('Email', m.email || ''); if(n.trim()) m.name = n.trim(); if(e2 != null) m.email = e2.trim(); save(); render(); if(ui.book === 'team') teamDrawer(); return; }
    if(a === 'toggle'){ S.open = S.open.includes(c.id) ? S.open.filter(x => x !== c.id) : [...S.open, c.id]; save(); render(); }
    else if(a === 'cal-add'){ const lbl = $('#lbl_' + c.id), day = $('#day_' + c.id).value; if(!lbl.value.trim()){ lbl.focus(); return; } c.cal.push({id:uid(), day:day === 'L' ? 'L' : +day, label:lbl.value.trim()}); save(); render(); }
    else if(a === 'cal-del'){ const j = snapshot(); c.cal = c.cal.filter(x => x.id !== el.dataset.i); save(); render(); toast('Date removed', restore(j)); }
    else if(a === 'ess-edit'){ const u = askUrl(el.dataset.k === 'manual' ? 'Link to the client manual (https://…)' : 'Link to the Drive folder (https://…)', c[el.dataset.k]); if(u != null){ c[el.dataset.k] = u; save(); render(); } }
    else if(a === 'doc-new'){ const name = prompt('Document name'); if(!name || !name.trim()) return; const u = askUrl('Link (https://…)'); if(!u) return; c.docs.push({id:uid(), name:name.trim(), url:u}); save(); render(); }
    else if(a === 'doc-edit'){ const d = c.docs.find(x => x.id === el.dataset.i); const name = prompt('Document name', d.name); if(name == null) return; const u = askUrl('Link (https://…)', d.url); if(u == null) return; d.name = name.trim() || d.name; d.url = u || d.url; save(); render(); }
    else if(a === 'doc-del'){ const j = snapshot(); c.docs = c.docs.filter(x => x.id !== el.dataset.i); save(); render(); toast('Document deleted', restore(j)); }
    else if(a === 'c-new'){ const name = prompt('Client name'); if(!name || !name.trim()) return; const n = {id:'c' + uid(), name:name.trim(), owner:S.me, backup:'', manual:'', drive:'', cal:[], docs:[]}; S.clients.push(n); S.open.push(n.id); save(); render(); }
    else if(a === 'c-ren'){ const name = prompt('Client name', c.name); if(name && name.trim()){ c.name = name.trim(); save(); render(); } }
    else if(a === 'c-del'){ const j = snapshot(); S.clients = S.clients.filter(x => x.id !== c.id); save(); render(); toast(`${c.name} deleted`, restore(j)); }
    else if(a === 'm-add'){ const n = $('#mName'), m = $('#mMail'); if(!n.value.trim()){ n.focus(); return; } S.team.push({id:'m' + uid(), name:n.value.trim(), email:m.value.trim(), allow:25}); save(); render(); if(ui.book === 'team') teamDrawer(); }
    else if(a === 'm-del'){ const id = el.dataset.m, j = snapshot(); S.team = S.team.filter(x => x.id !== id); S.clients.forEach(x => { if(x.owner === id) x.owner = ''; if(x.backup === id) x.backup = ''; }); S.vac = S.vac.filter(v => v.who !== id); if(S.me === id) S.me = S.team[0].id; save(); render(); if(ui.book === 'team') teamDrawer(); toast('Person removed', restore(j)); }
    else if(a === 'v-add'){ const f = $('#vFrom').value, t = $('#vTo').value; if(!f || !t || t < f){ toast('Choose a start date and an end date after it'); return; } S.vac.push({id:uid(), who:$('#vWho').value, start:f, end:t}); save(); render(); }
    else if(a === 'v-del'){ const j = snapshot(); S.vac = S.vac.filter(v => v.id !== el.dataset.i); save(); render(); toast('Absence removed', restore(j)); }
    else if(a === 'away'){ openDrawer(); }
    else if(a === 'close'){ closeDrawer(); }
    else if(a === 'drafts'){ drafts(); }
    else if(a === 'copy'){ const t = document.getElementById(el.dataset.t); if(t){ navigator.clipboard.writeText(t.value).then(() => toast('Copied'), () => { t.select(); toast('Press Ctrl+C to copy'); }); } }
    else if(a === 'reset'){ if(confirm('Reset? Your changes will be replaced by the original list of clients and the example team.')){ const j = snapshot(); S = seed(); save(); render(); toast('Reset done', restore(j)); } }
  });
  document.addEventListener('change', e => {
    const t = e.target;
    if(t.id === 'meSel'){ S.me = t.value; save(); render(); }
    else if(t.dataset.f){ const c = S.clients.find(x => x.id === t.dataset.c); c[t.dataset.f] = t.value; if(t.dataset.f === 'owner' && c.backup === t.value) c.backup = ''; save(); render(); }
    else if(t.id === 'aFrom' || t.id === 'aTo'){ const a = A(); a[t.id === 'aFrom' ? 'from' : 'to'] = t.value; if(a.to < a.from) a.to = a.from; a.chk = {}; a.open = null; save(); drawer(); }
    else if(t.dataset.bk){ A().bk[t.dataset.bk] = t.value; save(); drawer(); }
    else if(t.dataset.chk){ const a = A(); a.chk = a.chk || {}; a.chk[t.dataset.chk] = t.checked; a.open = t.checked ? (['wd', 'gm', 'gc'].find(k => !a.chk[k]) || '') : t.dataset.chk; save(); drawer(); }
  });
  document.addEventListener('input', e => { if(e.target.id === 'q'){ ui.q = e.target.value; render(); } if(/^bk(From|To|Type)$/.test(e.target.id)) bkInfo(); });
  document.addEventListener('change', e => { if(/^bk(From|To|Type)$/.test(e.target.id)) bkInfo(); });
  document.addEventListener('toggle', e => { const d = e.target;
    if(d.dataset && d.dataset.sec){ S.secOpen = S.secOpen || {}; if(d.open) S.secOpen[d.dataset.sec] = 1; else delete S.secOpen[d.dataset.sec]; save(); }
    if(d.dataset && d.dataset.step && d.open){ A().open = d.dataset.step; document.querySelectorAll('details[data-step]').forEach(x => { if(x !== d) x.open = false; }); } }, true);
  document.addEventListener('keydown', e => {
    if(e.key === 'Escape' && ui.book){ closeBook(); return; }
    if(e.key === 'Escape' && ui.drawer){ closeDrawer(); return; }
    if(e.key === 'Tab' && (ui.drawer || ui.book)){ const f = [...document.querySelectorAll('#layer button, #layer a, #layer input, #layer select, #layer textarea, #layer summary')].filter(x => !x.disabled && x.offsetParent);
      if(!f.length) return; const i = f.indexOf(document.activeElement);
      if(e.shiftKey && (i <= 0)){ e.preventDefault(); f[f.length - 1].focus(); } else if(!e.shiftKey && i === f.length - 1){ e.preventDefault(); f[0].focus(); } }
    if(e.key === 'Enter' && e.target.id && e.target.id.startsWith('lbl_')){ e.preventDefault(); const b = document.querySelector(`[data-a="cal-add"][data-c="${e.target.id.slice(4)}"]`); if(b) b.click(); }
  });
  $('#profBtn').addEventListener('click', e => { e.stopPropagation(); profMenu($('#profMenu').hidden); });
  document.addEventListener('click', e => { if(!e.target.closest('.prof')) profMenu(false); if(!e.target.closest('.lang-wrap')){ const m = document.querySelector('.lang-menu'); if(m) m.hidden = true; } }, true);
  $('#helpBtn').addEventListener('click', () => toast(`Set yourself as owner of your clients and choose a backup. Book holidays at the top. Before leaving, use “I'll be away” to hand over your clients.`));
  document.addEventListener('keydown', e => { if((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k'){ e.preventDefault(); $('#q').focus(); }
    if(e.key === 'Escape' && !$('#profMenu').hidden){ profMenu(false); $('#profBtn').focus(); } });
  $('#themeBtn').addEventListener('click', () => { S.theme = document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark'; save(); render(); });
  document.documentElement.lang = lang();
  render();
})();
