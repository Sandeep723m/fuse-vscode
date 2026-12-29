/* ===== EDIT HERE: prices in INR per user per month, and where the form goes ===== */
const PRICES = {
  starter:  { yearly: 799,  monthly: 999 },
  emerging: { yearly: 1499, monthly: 1899 },
  growth:   { yearly: 2499, monthly: 3099 }
};
const MIN_USERS = 3; // paid packages
const FORM_ENDPOINT = ''; // URL that receives the sign-up as a JSON POST
/* ================================================================================ */

let state = { sig: 0, ok: {}, day: 1, slot: '', ans: [1, 0, 1], step: 1, plan: 'Trial', yearly: true };
let note = FORM_ENDPOINT ? 'We use these details only to set up your account.' : 'Preview only. Registration is not connected yet.';
const inr = (n) => n.toLocaleString('en-IN');
const prices = (y) => { const k = y ? 'yearly' : 'monthly'; return { pStarter: inr(PRICES.starter[k]), pEmerging: inr(PRICES.emerging[k]), pGrowth: inr(PRICES.growth[k]), mStarter: inr(PRICES.starter[k] * MIN_USERS), mEmerging: inr(PRICES.emerging[k] * MIN_USERS), mGrowth: inr(PRICES.growth[k] * MIN_USERS) }; };
const set = (x) => { state = { ...state, ...x }; draw(); };
const values = () => {
    const s = state;
    const S = [
      { type: 'New go-live', source: 'Press release', head: 'Fjordline Freight goes live on a new ERP', co: 'Fjordline Freight AB', meta: 'Logistics, Gothenburg, Sweden', score: 86, person: 'Erik Nyström', title: 'Head of Finance Systems', why: 'Go-live this month, in a target region, in an industry you already sell to.' },
      { type: 'Promotion', source: 'Company news', head: 'Ingrid Solberg promoted to CIO', co: 'Halvorsen Shipping AS', meta: 'Maritime logistics, Oslo, Norway', score: 84, person: 'Ingrid Solberg', title: 'Chief Information Officer', why: 'New decision maker, promoted from IT risk, at a company that fits your profile.' },
      { type: 'System migration', source: 'Annual report', head: 'Sarvana Pharma to replace its core system', co: 'Sarvana Pharma Ltd', meta: 'Pharmaceuticals, Hyderabad, India', score: 73, person: 'Meera Kulkarni', title: 'IT Program Lead', why: 'Migration is budgeted and the industry is regulated. The timeline is not public yet.' },
      { type: 'Leadership change', source: 'Press release', head: 'Kestrel Foods appoints a new CFO', co: 'Kestrel Foods GmbH', meta: 'Food manufacturing, Munich, Germany', score: 69, person: 'Sofia Klein', title: 'Chief Financial Officer', why: 'New budget owner in a target country. No active project found so far.' }
    ];
    const ok = !!s.ok[s.sig];
    const D = [['Mon', 11, ['10:00', '14:00', '16:30']], ['Tue', 12, ['09:30', '11:00', '15:00', '17:00']], ['Wed', 13, ['11:30', '14:30']], ['Thu', 14, ['10:30', '12:00', '16:00']]];
    const Q = [
      ['What do you use today?', [['Spreadsheets', 25], ['Another CRM', 30], ['Nothing yet', 15]]],
      ['When do you want to decide?', [['This quarter', 40], ['This year', 22], ['Just looking', 5]]],
      ['How many people sell?', [['1 to 5', 12], ['6 to 50', 24], ['Over 50', 28]]]
    ];
    const score = Q.reduce((t, q, i) => t + q[1][s.ans[i]][1], 0);
    const P = ['Request sent by account owner', 'Head of Sales', 'Finance', 'Quote released to buyer'];
    return {
      signals: S.map((x, i) => ({ ...x, on: i === s.sig ? 'true' : 'false', pick: () => set({ sig: i }) })),
      cur: S[s.sig],
      accept: () => set({ ok: { ...s.ok, [s.sig]: !ok } }),
      acceptLabel: ok ? 'Added to pipeline' : 'Accept lead',
      acceptNote: ok ? 'In your pipeline under New. Click again to undo.' : 'Nothing enters the CRM until you accept it.',
      days: D.map((d, i) => ({ wd: d[0], n: d[1], on: i === s.day ? 'true' : 'false', bg: i === s.day ? 'var(--ink)' : 'var(--white)', fg: i === s.day ? 'var(--white)' : 'var(--ink)', pick: () => set({ day: i }) })),
      slots: D[s.day][2].map((t) => ({ t, pick: () => set({ slot: t }) })),
      booked: !!s.slot, notBooked: !s.slot,
      slotText: D[s.day][0] + ' ' + D[s.day][1] + ' January, ' + s.slot,
      rebook: () => set({ slot: '' }),
      questions: Q.map((q, i) => ({ q: q[0], opts: q[1].map((o, j) => { const on = s.ans[i] === j; return { t: o[0], on: on ? 'true' : 'false', bg: on ? 'var(--ink)' : 'var(--white)', fg: on ? 'var(--white)' : 'var(--ink)', line: on ? 'var(--ink)' : 'var(--muted)', pick: () => set({ ans: s.ans.map((a, k) => (k === i ? j : a)) }) }; }) })),
      qScore: score,
      qStage: score >= 75 ? 'Qualified' : score >= 50 ? 'Needs a call' : 'Nurture',
      qNext: score >= 75 ? 'Sent to a senior rep today' : score >= 50 ? 'Task created for the account owner' : 'Added to a follow-up sequence',
      steps: P.map((who, i) => { const done = i < s.step || s.step === 3; const now = i === s.step && s.step < 3; return { who, st: done ? (i === 0 ? 'Done' : i === 3 ? 'Released' : 'Approved') : now ? 'Waiting for decision' : i === 3 ? 'Locked' : 'Next', bg: done ? 'var(--lime)' : now ? 'var(--ink)' : 'var(--white)', fg: now ? 'var(--white)' : 'var(--ink)' }; }),
      approve: () => set({ step: s.step >= 3 ? 1 : s.step + 1 }),
      approveLabel: s.step === 1 ? 'Approve as Head of Sales' : s.step === 2 ? 'Approve as Finance' : 'Start again',
      ...prices(s.yearly),
      billNote: s.yearly ? 'billed yearly' : 'billed monthly',
      setYear: () => set({ yearly: true }), setMonth: () => set({ yearly: false }),
      yearOn: s.yearly ? 'true' : 'false', monthOn: s.yearly ? 'false' : 'true',
      yearBg: s.yearly ? 'var(--ink)' : 'transparent', yearFg: s.yearly ? 'var(--white)' : 'var(--ink)',
      monthBg: s.yearly ? 'transparent' : 'var(--ink)', monthFg: s.yearly ? 'var(--ink)' : 'var(--white)',
      plan: s.plan,
      cta: s.plan === 'Trial' ? 'Start 14-day free trial' : s.plan === 'Enterprise' ? 'Talk to us' : 'Register for ' + s.plan,
      minUsers: s.plan === 'Trial' ? 1 : MIN_USERS, usersHint: s.plan === 'Trial' ? 'How many people will try it?' : 'Minimum ' + MIN_USERS,
      pickTrial: () => set({ plan: 'Trial' }), pickStarter: () => set({ plan: 'Starter' }), pickEmerging: () => set({ plan: 'Emerging' }),
      pickGrowth: () => set({ plan: 'Growth' }), pickEnterprise: () => set({ plan: 'Enterprise' }),
      formNote: note,
    };
};
const lists = {
  questions: (q, i) => `<div role="group" aria-label="${q.q}" style="margin-bottom: 20px"><div style="font-weight: 600; margin-bottom: 8px">${q.q}</div><div style="display: flex; flex-wrap: wrap; gap: 8px">${q.opts.map((o, j) => `<button type="button" data-a="questions.${i}.opts.${j}" aria-pressed="${o.on}" style="border: 1.5px solid ${o.line}; background: ${o.bg}; color: ${o.fg}; border-radius: 10px; min-height: 46px; padding: 0 16px; font-weight: 500; font-size: 16px">${o.t}</button>`).join("")}</div></div>`,
  signals: (s, i) => `<button type="button" data-a="signals.${i}" aria-pressed="${s.on}">
    <span class="company c${i}">${s.co[0]}</span>
    <span><strong>${s.co}</strong><small>${s.type}</small></span>
    <b>${state.ok[i] ? '✓' : s.score}</b>
  </button>`,
  days: (d, i) => `<button type="button" data-a="days.${i}" aria-pressed="${d.on}" style="border: 0; border-radius: 12px; padding: 10px 4px; background: ${d.bg}; color: ${d.fg}"><span style="display: block; font-size: 15px">${d.wd}</span><span style="display: block; font-weight: 600; font-size: 26px; line-height: 1.2">${d.n}</span></button>`,
  slots: (t, i) => `<button type="button" data-a="slots.${i}" style="border: 1.5px solid var(--ink); border-radius: 10px; background: var(--white); color: var(--ink); font-weight: 600; min-height: 48px">${t.t}</button>`,
  steps: (p, i) => `<li style="display: flex; justify-content: space-between; align-items: center; gap: 14px; background: ${p.bg}; color: ${p.fg}; border-radius: 12px; padding: 14px 18px"><span style="font-weight: 600">${p.who}</span><span style="font-size: 16px; text-align: right">${p.st}</span></li>`
};
let v;
const get = (path) => path.split('.').reduce((o, k) => o[k], v);
const all = (q, f) => document.querySelectorAll(q).forEach(f);
function draw() {
  const focus = document.activeElement?.closest('[data-list]') ? document.activeElement.dataset.a : null;
  v = values();
 document.querySelector('.gauge').style.setProperty('--score', v.cur.score + '%');
 document.querySelector('#pending').textContent = v.signals.length - Object.values(state.ok).filter(Boolean).length;
  all('[data-list]', (e) => { e.innerHTML = v[e.dataset.list].map(lists[e.dataset.list]).join(''); });
  all('[data-t]', (e) => { e.textContent = get(e.dataset.t); });
  all('[data-if]', (e) => { e.hidden = !v[e.dataset.if]; });
  all('[data-on]', (e) => e.setAttribute('aria-pressed', v[e.dataset.on]));
  all('[data-css]', (e) => e.dataset.css.split(' ').forEach((c) => { const [p, k] = c.split(':'); e.style[p] = v[k]; }));
  document.getElementById('f-plan').value = v.plan;
  const u = document.getElementById('f-users'); u.min = v.minUsers; u.placeholder = v.usersHint;
  if (focus) { const e = document.querySelector('[data-a="' + focus + '"]'); if (e) e.focus({ preventScroll: true }); }
}
document.addEventListener('click', (e) => {
  const b = e.target.closest('[data-a]'); if (!b) return;
  const x = get(b.dataset.a); (typeof x === 'function' ? x : x.pick)();
});
document.getElementById('f-plan').addEventListener('change', (e) => set({ plan: e.target.value }));
document.getElementById('trial').addEventListener('submit', async (e) => {
  e.preventDefault();
  if (!FORM_ENDPOINT) { note = 'Preview only. No details were sent and no account was created.'; return draw(); }
  try {
    const r = await fetch(FORM_ENDPOINT, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(Object.fromEntries(new FormData(e.target))) });
    if (!r.ok) throw new Error(r.status);
    note = 'Thank you. Check your email for the next step.'; e.target.reset();
  } catch (err) { note = 'That did not go through. Please try again.'; }
  draw();
});
draw();

const toggle = document.querySelector('#toggle');
const menu = document.querySelector('#menu');
function showMenu(open) {
  toggle.setAttribute('aria-expanded', String(open));
  menu.classList.toggle('open', open);
  updateMobileTrial();
  toggle.textContent = open ? '×' : '☰';
}
toggle.onclick = () => showMenu(!menu.classList.contains('open'));
document.addEventListener('click', event => {
  if (!toggle.contains(event.target)) showMenu(false);
});
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && menu.classList.contains('open')) {
    showMenu(false);
    toggle.focus();
  }
});
const links = [...menu.children].filter(link => !link.classList.contains('button'));
function updateNavigation() {
  const active = links.findLast(link => document.querySelector(link.hash).getBoundingClientRect().top <= 130);
  for (const link of links) {
    if (link === active) link.setAttribute('aria-current', 'location');
    else link.removeAttribute('aria-current');
  }
}
window.addEventListener('scroll', updateNavigation, {passive:true});
updateNavigation();

// Show the trial button in either scroll direction on compact layouts.
const mobileLayout = matchMedia('(max-width: 900px)');
const mobileTrial = document.querySelector('.mobile-trial');
const secondSection = document.querySelector('main > section:nth-of-type(2)');
const registration = document.querySelector('#start');
const header = document.querySelector('#site');

// Measure the resting position, independent of the button's slide animation.
function trialWouldCoverControl() {
  const bottom = window.innerHeight - parseFloat(getComputedStyle(mobileTrial).bottom);
  const top = bottom - mobileTrial.offsetHeight;
  const left = (window.innerWidth - mobileTrial.offsetWidth) / 2;
  const right = left + mobileTrial.offsetWidth;
  const clearance = 20;
  for (const control of document.querySelectorAll('main section:not(#top, #start) :is(a, button)')) {
    const rect = control.getBoundingClientRect();
    if (rect.bottom > top - clearance && rect.top < bottom + clearance &&
        rect.right > left && rect.left < right) return true;
  }
  return false;
}

function updateMobileTrial() {
  const visible = mobileLayout.matches &&
    !menu.classList.contains('open') &&
    secondSection.getBoundingClientRect().top <= header.getBoundingClientRect().bottom &&
    registration.getBoundingClientRect().top >= window.innerHeight &&
    !trialWouldCoverControl();
  mobileTrial.toggleAttribute('inert', !visible);
}

window.addEventListener('scroll', updateMobileTrial, {passive:true});
window.addEventListener('resize', updateMobileTrial);
document.addEventListener('animationend', updateMobileTrial);
new ResizeObserver(updateMobileTrial).observe(document.querySelector('main'));
