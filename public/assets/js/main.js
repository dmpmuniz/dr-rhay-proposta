import { buildWaMessage, validateLead, waUrl } from './wa.js';

const $ = (sel) => document.querySelector(sel);
const $$ = (sel) => [...document.querySelectorAll(sel)];

// 1. Menu mobile
const menuBtn = $('#mobile-menu-btn');
const menu = $('#mobile-menu');
const setMenu = (open) => {
  menu.classList.toggle('hidden', !open);
  menuBtn.setAttribute('aria-expanded', String(open));
};
menuBtn.addEventListener('click', () => setMenu(menu.classList.contains('hidden')));
menu.addEventListener('click', (e) => { if (e.target.closest('a')) setMenu(false); });
// shortcut: popover nativo faria isto sozinho, mas ainda não é "Baseline amplamente disponível"; trocar em 2027
document.addEventListener('keydown', (e) => { if (e.key === 'Escape') setMenu(false); });
document.addEventListener('click', (e) => { if (!menuBtn.contains(e.target) && !menu.contains(e.target)) setMenu(false); });

// 2. Inclinação 3D sutil do card (só com mouse e sem "reduzir movimento")
const tiltScene = $('#tilt-scene');
const tiltCard = $('#tilt-card');
if (matchMedia('(hover: hover) and (prefers-reduced-motion: no-preference)').matches) {
  tiltScene.addEventListener('mousemove', (e) => {
    const r = tiltScene.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width - 0.5;
    const y = (e.clientY - r.top) / r.height - 0.5;
    tiltCard.style.transform = `rotateX(${-y * 8}deg) rotateY(${x * 10}deg)`;
  });
  tiltScene.addEventListener('mouseleave', () => { tiltCard.style.transform = ''; });
}

// 3. Slider "No consultório ↔ Na vida real": uma faixa define legenda e botão ativo
const MODES = {
  medico: { value: 96, badge: 'No consultório • CRM/SP 239.360', caption: '“Ciência metabólica, escuta ativa e estratégia personalizada para sua saúde evoluir com leveza.”' },
  split: { value: 50, badge: 'Os dois mundos, a mesma pessoa', caption: '“Eu vivo aquilo que ensino: medicina metabólica séria no consultório e movimento real fora dele.”' },
  aventura: { value: 4, badge: 'Na vida real • Movimento & liberdade', caption: '“A melhor terapia está no movimento: esporte, natureza, estrada e constância no dia a dia.”' },
};
const modeFor = (pct) => (pct >= 75 ? 'medico' : pct <= 25 ? 'aventura' : 'split');
const compare = $('#dual-compare');
const range = $('#dual-range');

function showPosition(pct, animate) {
  compare.classList.toggle('smooth-anim', animate);
  compare.style.setProperty('--pos', `${pct}%`);
  range.value = pct;
  const key = modeFor(pct);
  $('#dual-badge').textContent = MODES[key].badge;
  $('#dual-caption').textContent = MODES[key].caption;
  range.setAttribute('aria-valuetext', MODES[key].badge);
  $$('[data-mode]').forEach((btn) => btn.setAttribute('aria-pressed', String(btn.dataset.mode === key)));
}
range.addEventListener('input', () => showPosition(Number(range.value), false));
$$('[data-mode]').forEach((btn) => btn.addEventListener('click', () => showPosition(MODES[btn.dataset.mode].value, true)));

// 4. Áreas de atuação: os painéis estão no HTML; aqui só alternamos qual aparece
const pillarTabs = $$('[data-pillar]');
pillarTabs.forEach((btn) => btn.addEventListener('click', () => {
  pillarTabs.forEach((tab) => {
    tab.setAttribute('aria-pressed', String(tab === btn));
    $(`#${tab.getAttribute('aria-controls')}`).hidden = tab !== btn;
  });
}));

// 5. Pré-agendamento (<dialog> nativo: foco, Esc e "voltar" já vêm prontos) → WhatsApp
const modal = $('#booking-modal');
const form = $('#booking-form');
const preview = $('#wa-preview');
const formError = $('#form-error');
const fallback = $('#wa-fallback');

const readLead = () => {
  const data = new FormData(form);
  return {
    name: data.get('name') ?? '',
    goal: data.get('goal') ?? '',
    format: data.get('format') ?? '',
    shift: data.get('shift') ?? '',
    consent: data.has('consent'),
  };
};
const refreshPreview = () => { preview.textContent = buildWaMessage(readLead()); };

form.addEventListener('input', () => {
  formError.classList.add('hidden');
  refreshPreview();
});

$$('[data-open-modal]').forEach((btn) => btn.addEventListener('click', () => {
  if (btn.dataset.preset) form.elements.goal.value = btn.dataset.preset;
  fallback.classList.add('hidden');
  formError.classList.add('hidden');
  refreshPreview();
  modal.showModal();
}));
$('#close-modal-btn').addEventListener('click', () => modal.close());
// clique no fundo escuro fecha (closedby="any" ainda não funciona em todos os navegadores)
modal.addEventListener('click', (e) => { if (e.target === modal) modal.close(); });

form.addEventListener('submit', (e) => {
  e.preventDefault();
  const lead = readLead();
  const error = validateLead(lead);
  if (error) {
    formError.textContent = error;
    formError.classList.remove('hidden');
    return;
  }
  const url = waUrl(buildWaMessage(lead));
  $('#wa-direct-link').href = url;
  fallback.classList.remove('hidden');
  window.open(url, '_blank', 'noopener,noreferrer');
});
