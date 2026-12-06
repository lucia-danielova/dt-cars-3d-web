import { COMPANY_INFO, CAR_ZONES, getZoneById, getAllItems, getItemById } from './data/services.js';
import { VEHICLE_TYPES } from './config.js';
import { CarShowroomScene } from './scene/carScene.js';

const STORAGE_KEY = 'dtcars_3d_calculator_v2';
const WEB3FORMS_KEY =
  document.querySelector('meta[name="web3forms-access-key"]')?.content.trim() || '';

// SVG ikony pre spodný dok (jednoduché, čisté čiarové ikony)
const ZONE_ICONS = {
  engine: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><path d="M7 10V7h8v3m-4-3V4m-3 0h6M4 11h2l2-2h8l2 2h2v7h-3l-2 2H9l-2-2H4v-7z" stroke-linecap="round" stroke-linejoin="round"/></svg>`,
  wheels: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="3"/><path d="M12 3v6M12 15v6M3 12h6M15 12h6"/></svg>`,
  brakes: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><circle cx="12" cy="12" r="8"/><circle cx="12" cy="12" r="2.5"/><path d="M18.5 6.5A9.5 9.5 0 0 1 21 12a9.5 9.5 0 0 1-2.5 5.5" stroke-width="2.2" stroke-linecap="round"/></svg>`,
  cabin: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><path d="M12 3v18M3 12h18M5.6 5.6l12.8 12.8M18.4 5.6L5.6 18.4" stroke-linecap="round"/></svg>`,
  body: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><path d="M4 14l2-5h12l2 5v4H4v-4z" stroke-linejoin="round"/><path d="M7 14h2M15 14h2M2 10l2 1M22 10l-2 1" stroke-linecap="round"/></svg>`,
  exhaust: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><path d="M3 14h7l3-4h8v4h-6l-3 4H3v-4z" stroke-linejoin="round"/></svg>`,
  maintenance: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><path d="M9 5H7a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V7a2 2 0 0 0-2-2h-2M9 5a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2M9 5h6M9 13l2 2 4-4" stroke-linecap="round" stroke-linejoin="round"/></svg>`
};

// Aplikačný stav
const state = {
  activeZoneId: 'engine',
  drawerOpen: false,
  drawerTab: 'zone', // 'zone' | 'calculator'
  zoneSubtab: 'symptoms', // 'symptoms' | 'services'
  vehicleType: 'car', // 'car' | 'suv'
  selectedIds: [],
  lastOrderText: '',
  lastOrderSubject: ''
};

// DOM referencie
const dom = {
  canvasMount: document.getElementById('canvas-mount'),
  hotspotsLayer: document.getElementById('hotspots-layer'),
  hoverTooltip: document.getElementById('hover-tooltip'),
  sceneLoader: document.getElementById('scene-loader'),
  sceneLoaderBar: document.getElementById('scene-loader-bar'),
  sceneLoaderText: document.getElementById('scene-loader-text'),
  webglFallback: document.getElementById('webgl-fallback'),
  webglFallbackText: document.getElementById('webgl-fallback-text'),

  topbarCartCount: document.getElementById('topbar-cart-count'),
  openCalculatorBtn: document.getElementById('open-calculator-btn'),
  brandResetLink: document.getElementById('brand-reset-link'),
  navDiagnostics: document.getElementById('nav-diagnostics'),
  mobileMenuBtn: document.getElementById('mobile-menu-btn'),
  mobileMenu: document.getElementById('mobile-menu'),
  mobileNavDiagnostics: document.getElementById('mobile-nav-diagnostics'),
  mobileToggleParts: document.getElementById('mobile-toggle-parts'),
  mobileResetView: document.getElementById('mobile-reset-view'),

  drawerZoneSwitcher: document.getElementById('drawer-zone-switcher'),
  togglePartsBtn: document.getElementById('toggle-parts-btn'),
  togglePartsLabel: document.getElementById('toggle-parts-label'),
  resetViewBtn: document.getElementById('reset-view-btn'),

  drawer: document.getElementById('service-drawer'),
  closeDrawerBtn: document.getElementById('close-drawer-btn'),
  tabZoneBtn: document.getElementById('tab-zone-btn'),
  tabCalcBtn: document.getElementById('tab-calculator-btn'),
  drawerTabCount: document.getElementById('drawer-tab-count'),
  drawerZoneView: document.getElementById('drawer-zone-view'),
  drawerCalcView: document.getElementById('drawer-calculator-view'),
  zoneMetaLine: document.getElementById('zone-meta-line'),
  drawerHeading: document.getElementById('drawer-heading'),
  zoneSubtitleText: document.getElementById('zone-subtitle-text'),
  subtabHint: document.getElementById('subtab-hint'),
  zoneItemsList: document.getElementById('zone-items-list'),

  drawerMiniFooter: document.getElementById('drawer-mini-footer'),
  miniFooterCount: document.getElementById('mini-footer-count'),
  miniFooterPrice: document.getElementById('mini-footer-price'),
  miniOpenCalcBtn: document.getElementById('mini-open-calc-btn'),

  vehicleRateHint: document.getElementById('vehicle-rate-hint'),
  calcItemsList: document.getElementById('calculator-items-list'),
  clearCalculatorBtn: document.getElementById('clear-calculator-btn'),
  calcTotalPrice: document.getElementById('calc-total-price'),
  calcTotalTime: document.getElementById('calc-total-time'),
  proceedBookingBtn: document.getElementById('proceed-booking-btn'),

  bookingModal: document.getElementById('booking-modal'),
  bookingForm: document.getElementById('booking-form'),
  bookingInheritedSummary: document.getElementById('booking-inherited-summary'),
  bookingFormError: document.getElementById('booking-form-error'),
  bookingConfirmation: document.getElementById('booking-confirmation'),
  confirmRefCode: document.getElementById('confirm-ref-code'),
  confirmationDetails: document.getElementById('confirmation-details'),
  confirmCopyBtn: document.getElementById('confirm-copy-btn'),
  confirmMailtoBtn: document.getElementById('confirm-mailto-btn'),
  confirmDoneBtn: document.getElementById('confirm-done-btn'),

  catalogSearchInput: document.getElementById('catalog-search-input'),
  catalogGrid: document.getElementById('catalog-grid'),

  localGlbInput: document.getElementById('local-glb-input'),
  restoreProceduralBtn: document.getElementById('restore-procedural-btn'),
  activeModelStatus: document.getElementById('active-model-status'),

  toast: document.getElementById('toast')
};

let toastTimer = 0;
let drawerHideTimer = 0;

function showToast(message, tone = 'info') {
  window.clearTimeout(toastTimer);
  dom.toast.textContent = message;
  dom.toast.dataset.tone = tone;
  dom.toast.classList.add('is-visible');
  toastTimer = window.setTimeout(() => {
    dom.toast.classList.remove('is-visible');
  }, 3000);
}

// =========================================================================
// Cenové a časové výpočty (s automatickou sadzbou pre Osobný / SUV)
// =========================================================================
function getScaledPrice(item) {
  const multiplier = item.scaleWithSuv ? VEHICLE_TYPES[state.vehicleType].multiplier : 1.0;
  return {
    min: Math.round((item.priceMin * multiplier) / 5) * 5,
    max: Math.round((item.priceMax * multiplier) / 5) * 5
  };
}

function formatDurationRange(minMinutes, maxMinutes) {
  if (minMinutes === 0 && maxMinutes === 0) return '0 min';

  const fmt = (mins) => {
    if (mins < 60) return `${mins} min`;
    const h = Math.floor(mins / 60);
    const m = mins % 60;
    return m === 0 ? `${h} hod` : `${h} hod ${m} min`;
  };

  if (minMinutes === maxMinutes) return fmt(minMinutes);
  return `${fmt(minMinutes)} – ${fmt(maxMinutes)}`;
}

function calculateTotals() {
  let priceMin = 0;
  let priceMax = 0;
  let timeMin = 0;
  let timeMax = 0;
  const items = [];

  for (const id of state.selectedIds) {
    const item = getItemById(id);
    if (!item) continue;
    const scaled = getScaledPrice(item);
    priceMin += scaled.min;
    priceMax += scaled.max;
    timeMin += item.timeMin;
    timeMax += item.timeMax;
    items.push({ ...item, scaledMin: scaled.min, scaledMax: scaled.max });
  }

  return {
    items,
    priceMin,
    priceMax,
    timeMin,
    timeMax,
    priceLabel: items.length ? `${priceMin} € – ${priceMax} €` : '0 €',
    timeLabel: formatDurationRange(timeMin, timeMax)
  };
}

function formatItemCount(n) {
  if (n === 1) return '1 položka';
  if (n >= 2 && n <= 4) return `${n} položky`;
  return `${n} položiek`;
}

// =========================================================================
// Perzistencia v localStorage
// =========================================================================
function loadPersistedState() {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return;
    const parsed = JSON.parse(raw);
    if (parsed && typeof parsed === 'object') {
      if (parsed.vehicleType === 'car' || parsed.vehicleType === 'suv') {
        state.vehicleType = parsed.vehicleType;
      }
      if (Array.isArray(parsed.selectedIds)) {
        state.selectedIds = parsed.selectedIds.filter((id) => Boolean(getItemById(id)));
      }
    }
  } catch {
    // Ignore storage read errors in restricted iframe environments
  }
}

function persistState() {
  try {
    window.localStorage.setItem(
      STORAGE_KEY,
      JSON.stringify({
        vehicleType: state.vehicleType,
        selectedIds: state.selectedIds
      })
    );
  } catch {
    // Ignore storage write errors
  }
}

// =========================================================================
// Prepínač všetkých 7 sekcií v bočnom paneli diagnostiky
// =========================================================================
function renderDrawerZoneSwitcher() {
  if (!dom.drawerZoneSwitcher) return;
  dom.drawerZoneSwitcher.replaceChildren();

  CAR_ZONES.forEach((zone) => {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'drawer-zone-btn';
    btn.dataset.zone = zone.id;
    btn.innerHTML = `${ZONE_ICONS[zone.icon] || ''}<span>${zone.shortLabel}</span>`;
    btn.addEventListener('click', () => {
      openZone(zone.id);
    });
    dom.drawerZoneSwitcher.appendChild(btn);
  });
}

function syncZoneSwitcherState() {
  if (!dom.drawerZoneSwitcher) return;
  dom.drawerZoneSwitcher.querySelectorAll('.drawer-zone-btn').forEach((btn) => {
    const active = state.drawerOpen && state.drawerTab === 'zone' && btn.dataset.zone === state.activeZoneId;
    btn.classList.toggle('is-active', active);
    btn.setAttribute('aria-pressed', String(active));
  });
}

// =========================================================================
// Bočný panel: Diagnostika zóny + Kalkulačka
// =========================================================================
function openDrawer(tab = 'zone') {
  window.clearTimeout(drawerHideTimer);
  state.drawerOpen = true;
  state.drawerTab = tab;

  dom.drawer.classList.remove('hidden');
  dom.drawer.setAttribute('aria-hidden', 'false');
  window.requestAnimationFrame(() => {
    dom.drawer.classList.add('is-open');
  });

  syncDrawerTabs();
  syncZoneSwitcherState();
}

function closeDrawer() {
  if (!state.drawerOpen) return;
  state.drawerOpen = false;
  dom.drawer.classList.remove('is-open');
  dom.drawer.setAttribute('aria-hidden', 'true');
  carScene?.clearSelection();
  syncZoneSwitcherState();

  drawerHideTimer = window.setTimeout(() => {
    if (!state.drawerOpen) dom.drawer.classList.add('hidden');
  }, 250);
}

function syncDrawerTabs() {
  const isZone = state.drawerTab === 'zone';
  dom.tabZoneBtn.classList.toggle('is-active', isZone);
  dom.tabZoneBtn.setAttribute('aria-selected', String(isZone));
  dom.tabCalcBtn.classList.toggle('is-active', !isZone);
  dom.tabCalcBtn.setAttribute('aria-selected', String(!isZone));

  dom.drawerZoneView.classList.toggle('hidden', !isZone);
  dom.drawerCalcView.classList.toggle('hidden', isZone);
  updateMiniFooterVisibility();
}

function openZone(zoneId) {
  const zone = getZoneById(zoneId);
  if (!zone) return;

  state.activeZoneId = zoneId;
  carScene?.focusZone(zoneId);
  renderZonePanel();
  openDrawer('zone');
}

function renderZonePanel() {
  const zone = getZoneById(state.activeZoneId);
  if (!zone) return;

  const animLabel =
    zone.animation === 'hood'
      ? 'Kapota otvorená · detail motora'
      : zone.animation === 'doors'
        ? 'Dvere otvorené · pohľad do interiéru'
        : 'Detail vybranej zóny';

  dom.zoneMetaLine.textContent = animLabel;
  dom.drawerHeading.textContent = zone.title;
  dom.zoneSubtitleText.textContent = zone.subtitle;

  document.querySelectorAll('[data-zone-subtab]').forEach((btn) => {
    const active = btn.dataset.zoneSubtab === state.zoneSubtab;
    btn.classList.toggle('is-active', active);
    btn.setAttribute('aria-selected', String(active));
  });

  dom.subtabHint.textContent =
    state.zoneSubtab === 'symptoms'
      ? 'Neviete, ktorá súčiastka je chybná? Vyberte prejav, ktorý pozorujete pri jazde.'
      : 'Štandardné servisné a pneuservisné úkony pre túto oblasť vozidla.';

  const list = state.zoneSubtab === 'symptoms' ? zone.symptoms : zone.services;
  dom.zoneItemsList.replaceChildren();

  list.forEach((item) => {
    const isSelected = state.selectedIds.includes(item.id);
    const scaled = getScaledPrice(item);

    const card = document.createElement('article');
    card.className = `diag-card${isSelected ? ' is-selected' : ''}`;

    const title = document.createElement('h3');
    title.className = 'diag-card-title';
    title.textContent = item.title;

    const desc = document.createElement('p');
    desc.className = 'diag-card-desc';
    desc.textContent = item.description;

    const footer = document.createElement('div');
    footer.className = 'diag-card-footer';

    const meta = document.createElement('div');
    meta.className = 'diag-card-meta';
    meta.innerHTML = `<span class="diag-price tabular-num">od ${scaled.min} €</span><span aria-hidden="true">·</span><span class="tabular-num">${formatDurationRange(item.timeMin, item.timeMax)}</span>`;

    const toggleBtn = document.createElement('button');
    toggleBtn.type = 'button';
    toggleBtn.className = `diag-toggle-btn${isSelected ? ' is-selected' : ''}`;
    toggleBtn.textContent = isSelected ? '✓ Vybrané' : '+ Pridať';
    toggleBtn.addEventListener('click', () => {
      toggleItemSelection(item.id);
    });

    footer.append(meta, toggleBtn);
    card.append(title, desc, footer);
    dom.zoneItemsList.appendChild(card);
  });
}

function toggleItemSelection(itemId) {
  const index = state.selectedIds.indexOf(itemId);
  const item = getItemById(itemId);
  if (!item) return;

  if (index >= 0) {
    state.selectedIds.splice(index, 1);
    showToast(`Odobrané: ${item.title}`);
  } else {
    state.selectedIds.push(itemId);
    showToast(`Pridané do kalkulačky: ${item.title}`);
  }

  persistState();
  syncAllCalculatorViews();
}

function updateMiniFooterVisibility() {
  const show = state.drawerTab === 'zone' && state.selectedIds.length > 0;
  dom.drawerMiniFooter.classList.toggle('hidden', !show);
}

function renderCalculatorPanel() {
  const totals = calculateTotals();
  const vehicle = VEHICLE_TYPES[state.vehicleType];

  dom.topbarCartCount.textContent = String(totals.items.length);
  dom.drawerTabCount.textContent = String(totals.items.length);
  dom.miniFooterCount.textContent = formatItemCount(totals.items.length);
  dom.miniFooterPrice.textContent = totals.priceLabel;
  dom.vehicleRateHint.textContent = vehicle.shortLabel;

  document.querySelectorAll('[data-vehicle-type]').forEach((btn) => {
    const active = btn.dataset.vehicleType === state.vehicleType;
    btn.classList.toggle('is-active', active);
    btn.setAttribute('aria-pressed', String(active));
  });

  dom.clearCalculatorBtn.disabled = totals.items.length === 0;
  dom.calcItemsList.replaceChildren();

  if (totals.items.length === 0) {
    const empty = document.createElement('div');
    empty.className = 'calc-empty';
    empty.textContent =
      'Zatiaľ ste nevybrali žiadny úkon ani príznak. Kliknite na 3D model auta a pridajte položky do odhadu.';
    dom.calcItemsList.appendChild(empty);
  } else {
    totals.items.forEach((item) => {
      const row = document.createElement('article');
      row.className = 'calc-item';

      const info = document.createElement('div');
      info.className = 'calc-item-info';

      const meta = document.createElement('span');
      meta.className = 'calc-item-meta';
      meta.textContent = `${item.zoneTitle} · ${item.type === 'symptom' ? 'Príznak' : 'Servisný úkon'}`;

      const title = document.createElement('p');
      title.className = 'calc-item-title';
      title.textContent = item.title;

      const numbers = document.createElement('span');
      numbers.className = 'calc-item-numbers tabular-num';
      numbers.textContent = `${item.scaledMin} € – ${item.scaledMax} € · ${formatDurationRange(item.timeMin, item.timeMax)}`;

      info.append(meta, title, numbers);

      const removeBtn = document.createElement('button');
      removeBtn.type = 'button';
      removeBtn.className = 'calc-remove-btn';
      removeBtn.setAttribute('aria-label', `Odstrániť ${item.title}`);
      removeBtn.textContent = '✕';
      removeBtn.addEventListener('click', () => {
        toggleItemSelection(item.id);
      });

      row.append(info, removeBtn);
      dom.calcItemsList.appendChild(row);
    });
  }

  dom.calcTotalPrice.textContent = totals.priceLabel;
  dom.calcTotalTime.textContent = totals.timeLabel;
  updateMiniFooterVisibility();
}

function syncAllCalculatorViews() {
  renderZonePanel();
  renderCalculatorPanel();
  renderCatalogGrid(dom.catalogSearchInput.value);
}

// =========================================================================
// Modálne okná (Objednávka, Katalóg, 3D Model, Kontakt)
// =========================================================================
function openModal(modalId) {
  const modal = document.getElementById(modalId);
  if (!modal) return;
  modal.classList.remove('hidden');
}

function closeAllModals() {
  document.querySelectorAll('.modal-backdrop:not(.hidden)').forEach((modal) => {
    modal.classList.add('hidden');
  });
}

function closeTopModal() {
  const openModals = [...document.querySelectorAll('.modal-backdrop:not(.hidden)')];
  if (openModals.length === 0) return false;
  const topModal = openModals.find((m) => m.classList.contains('modal-layer-top')) || openModals[openModals.length - 1];
  topModal.classList.add('hidden');
  return true;
}

function openBookingModal() {
  const totals = calculateTotals();
  const vehicle = VEHICLE_TYPES[state.vehicleType];

  dom.bookingForm.classList.remove('hidden');
  dom.bookingConfirmation.classList.add('hidden');
  dom.bookingFormError.classList.add('hidden');

  // Nastav dnešný dátum ako minimum pre výber termínu
  const dateInput = document.getElementById('book-date');
  const todayIso = new Date().toISOString().split('T')[0];
  dateInput.min = todayIso;

  dom.bookingInheritedSummary.replaceChildren();

  const topRow = document.createElement('div');
  topRow.className = 'inherited-top';
  topRow.innerHTML = `<span>Typ vozidla: <strong>${vehicle.label}</strong></span><strong class="tabular-num">${totals.items.length ? `${totals.priceLabel} · ${totals.timeLabel}` : 'Všeobecná obhliadka / dopyt'}</strong>`;

  const listEl = document.createElement('p');
  listEl.className = 'inherited-list';
  if (totals.items.length > 0) {
    const groupedZones = [...new Set(totals.items.map((item) => item.zoneTitle))];
    listEl.textContent = `Vybrané oblasti (${groupedZones.join(', ')}): ${totals.items.map((i) => i.title).join('; ')}.`;
  } else {
    listEl.textContent =
      'Nevybrali ste žiadne konkrétne položky z 3D modelu — opíšte prosím problém vlastnými slovami v poznámke nižšie.';
  }

  dom.bookingInheritedSummary.append(topRow, listEl);
  openModal('booking-modal');
}

function createOrderReference() {
  const year = new Date().getFullYear();
  const code = String(Math.floor(1000 + Math.random() * 9000));
  return `DT-${year}-${code}`;
}

function buildOrderPlainText(formValues, totals, refCode) {
  const vehicle = VEHICLE_TYPES[state.vehicleType];
  const itemLines = totals.items.length
    ? totals.items.map(
        (item) =>
          `  - [${item.zoneTitle}] ${item.title} (${item.scaledMin} € – ${item.scaledMax} €)`
      )
    : ['  - Všeobecná diagnostika / konzultácia bez vybraných položiek'];

  return [
    `NEZÁVÄZNÁ OBJEDNÁVKA SERVISU — ${COMPANY_INFO.name}`,
    `Referenčné číslo: ${refCode}`,
    ``,
    `ZÁKAZNÍK`,
    `Meno a priezvisko: ${formValues.name}`,
    `Telefón: ${formValues.phone}`,
    `E-mail: ${formValues.email}`,
    ``,
    `VOZIDLO A TERMÍN`,
    `Typ vozidla: ${vehicle.label}`,
    `Značka, model a rok: ${formValues.vehicle}`,
    `EČV / VIN: ${formValues.vin || 'Neuvedené'}`,
    `Preferovaný termín: ${formValues.date || 'Podľa dohody'} (${formValues.slot})`,
    ``,
    `VYBRANÉ ÚKONY A PRÍZNAKY Z 3D MODELU`,
    ...itemLines,
    ``,
    `ORIENTAČNÝ ODHAD`,
    `Cena: ${totals.items.length ? totals.priceLabel : 'Podľa obhliadky'}`,
    `Odhadovaný čas: ${totals.items.length ? totals.timeLabel : 'Podľa obhliadky'}`,
    `Poznámka zákazníka: ${formValues.note || 'Bez doplňujúcej poznámky'}`,
    ``,
    `Prevádzka: ${COMPANY_INFO.address} | Tel.: ${COMPANY_INFO.phones[0]}`
  ].join('\n');
}

async function copyText(text) {
  try {
    if (navigator.clipboard && window.isSecureContext) {
      await navigator.clipboard.writeText(text);
      return true;
    }
    const field = document.createElement('textarea');
    field.value = text;
    field.setAttribute('readonly', '');
    field.style.position = 'fixed';
    field.style.opacity = '0';
    document.body.appendChild(field);
    field.select();
    const ok = document.execCommand('copy');
    field.remove();
    return ok;
  } catch {
    return false;
  }
}

async function handleBookingSubmit(event) {
  event.preventDefault();

  const values = {
    name: document.getElementById('book-name').value.trim(),
    phone: document.getElementById('book-phone').value.trim(),
    email: document.getElementById('book-email').value.trim(),
    vehicle: document.getElementById('book-vehicle').value.trim(),
    vin: document.getElementById('book-vin').value.trim(),
    date: document.getElementById('book-date').value,
    slot: document.getElementById('book-slot').value,
    note: document.getElementById('book-note').value.trim()
  };

  if (!values.name || !values.phone || !values.email || !values.vehicle) {
    dom.bookingFormError.textContent =
      'Vyplňte prosím všetky povinné polia (meno, telefón, e-mail a údaje o vozidle).';
    dom.bookingFormError.classList.remove('hidden');
    return;
  }

  dom.bookingFormError.classList.add('hidden');
  const totals = calculateTotals();
  const refCode = createOrderReference();
  const plainSummary = buildOrderPlainText(values, totals, refCode);
  const subject = `Nezáväzná objednávka ${refCode} — ${values.vehicle}`;

  state.lastOrderText = plainSummary;
  state.lastOrderSubject = subject;

  // Voliteľné online odoslanie cez Web3Forms, ak je nastavený kľúč
  if (WEB3FORMS_KEY) {
    try {
      const fd = new FormData();
      fd.set('access_key', WEB3FORMS_KEY);
      fd.set('subject', subject);
      fd.set('from_name', COMPANY_INFO.name);
      fd.set('message', plainSummary);
      await fetch('https://api.web3forms.com/submit', { method: 'POST', body: fd });
    } catch {
      // Zobrazíme lokálne potvrdenie + možnosť odoslať e-mailom
    }
  }

  dom.confirmRefCode.textContent = refCode;
  dom.confirmationDetails.replaceChildren();

  const summaryCells = [
    { label: 'Zákazník', value: `${values.name} · ${values.phone}` },
    { label: 'E-mail', value: values.email },
    { label: 'Vozidlo', value: `${values.vehicle} (${VEHICLE_TYPES[state.vehicleType].shortLabel})` },
    { label: 'EČV / VIN', value: values.vin || 'Neuvedené' },
    { label: 'Preferovaný termín', value: `${values.date || 'Podľa dohody'} · ${values.slot}` },
    {
      label: 'Orientačný odhad',
      value: totals.items.length ? `${totals.priceLabel} (${totals.timeLabel})` : 'Podľa obhliadky'
    },
    {
      label: 'Vybrané úkony a príznaky',
      value: totals.items.length
        ? totals.items.map((item) => `${item.zoneTitle}: ${item.title}`).join(' · ')
        : 'Všeobecná obhliadka vozidla',
      wide: true
    }
  ];

  if (values.note) {
    summaryCells.push({ label: 'Poznámka zákazníka', value: values.note, wide: true });
  }

  summaryCells.forEach((cell) => {
    const box = document.createElement('div');
    box.className = `confirm-cell${cell.wide ? ' is-wide' : ''}`;
    const lbl = document.createElement('span');
    lbl.textContent = cell.label;
    const val = document.createElement('strong');
    val.textContent = cell.value;
    box.append(lbl, val);
    dom.confirmationDetails.appendChild(box);
  });

  dom.bookingForm.classList.add('hidden');
  dom.bookingConfirmation.classList.remove('hidden');
  showToast('Nezáväzná objednávka bola zaevidovaná.');
}

// =========================================================================
// Katalóg všetkých služieb s vyhľadávaním
// =========================================================================
function renderCatalogGrid(query = '') {
  const needle = query.trim().toLowerCase();
  const allItems = getAllItems().filter((item) => {
    if (!needle) return true;
    return (
      item.title.toLowerCase().includes(needle) ||
      item.description.toLowerCase().includes(needle) ||
      item.zoneTitle.toLowerCase().includes(needle)
    );
  });

  dom.catalogGrid.replaceChildren();
  if (allItems.length === 0) {
    const empty = document.createElement('p');
    empty.className = 'calc-empty';
    empty.textContent = 'Pre zadaný výraz sme nenašli žiadnu službu ani príznak.';
    dom.catalogGrid.appendChild(empty);
    return;
  }

  allItems.forEach((item) => {
    const isSelected = state.selectedIds.includes(item.id);
    const scaled = getScaledPrice(item);

    const card = document.createElement('article');
    card.className = 'catalog-card';

    const top = document.createElement('div');
    top.innerHTML = `<p class="catalog-card-meta">${item.zoneTitle} · ${item.type === 'symptom' ? 'Príznak (pre laika)' : 'Bežný úkon'}</p>`;
    const h3 = document.createElement('h3');
    h3.textContent = item.title;
    const p = document.createElement('p');
    p.textContent = item.description;
    top.append(h3, p);

    const actions = document.createElement('div');
    actions.className = 'catalog-card-actions';

    const priceInfo = document.createElement('span');
    priceInfo.className = 'diag-price tabular-num';
    priceInfo.textContent = `od ${scaled.min} €`;

    const btnGroup = document.createElement('div');
    btnGroup.style.display = 'flex';
    btnGroup.style.gap = '6px';

    const showZoneBtn = document.createElement('button');
    showZoneBtn.type = 'button';
    showZoneBtn.className = 'diag-toggle-btn';
    showZoneBtn.textContent = '3D zóna';
    showZoneBtn.addEventListener('click', () => {
      closeAllModals();
      openZone(item.zoneId);
    });

    const addBtn = document.createElement('button');
    addBtn.type = 'button';
    addBtn.className = `diag-toggle-btn${isSelected ? ' is-selected' : ''}`;
    addBtn.textContent = isSelected ? '✓ Vybrané' : '+ Pridať';
    addBtn.addEventListener('click', () => {
      toggleItemSelection(item.id);
    });

    btnGroup.append(showZoneBtn, addBtn);
    actions.append(priceInfo, btnGroup);
    card.append(top, actions);
    dom.catalogGrid.appendChild(card);
  });
}

// =========================================================================
// Inicializácia stavu, UI a 3D scény
// =========================================================================
let carScene = null;

loadPersistedState();
renderDrawerZoneSwitcher();
syncAllCalculatorViews();

try {
  carScene = new CarShowroomScene({
    container: dom.canvasMount,
    hotspotLayer: dom.hotspotsLayer,
    hoverTooltip: dom.hoverTooltip,
    onZoneSelect: (zoneId) => {
      state.activeZoneId = zoneId;
      renderZonePanel();
      openDrawer('zone');
    },
    onLoadProgress: (percent, label) => {
      dom.sceneLoaderBar.style.width = `${percent}%`;
      dom.sceneLoaderText.textContent = label;
    },
    onLoadComplete: ({ source, url }) => {
      dom.sceneLoader.classList.add('is-done');
      if (source === 'glb') {
        dom.activeModelStatus.textContent = `Aktívny model: Vlastný 3D model (${url || 'lokálny .glb'})`;
        showToast('Vlastný 3D model (.glb) bol úspešne načítaný.');
      } else {
        dom.activeModelStatus.textContent =
          'Aktívny model: Vstavaný 3D sportback (otváracia kapota a dvere)';
      }
    },
    onFallbackActivated: (reason) => {
      dom.sceneLoader.classList.add('is-done');
      dom.webglFallback.classList.remove('hidden');
      dom.webglFallbackText.textContent = reason;
    }
  });
} catch (error) {
  console.error('Chyba pri spúšťaní 3D scény:', error);
  dom.sceneLoader.classList.add('is-done');
  dom.webglFallback.classList.remove('hidden');
  dom.webglFallbackText.textContent =
    '3D zobrazenie nie je dostupné v tomto prehliadači — všetky zóny a kalkulačka fungujú cez spodné menu.';
}

// =========================================================================
// Event listenery
// =========================================================================
dom.brandResetLink.addEventListener('click', (event) => {
  event.preventDefault();
  closeDrawer();
  carScene?.resetView();
  dom.togglePartsBtn?.classList.remove('is-active');
  if (dom.togglePartsLabel) dom.togglePartsLabel.textContent = 'Otvoriť kapotu a dvere';
});

dom.navDiagnostics.addEventListener('click', () => {
  openZone(state.activeZoneId || 'engine');
});

dom.openCalculatorBtn.addEventListener('click', () => {
  openDrawer('calculator');
});

dom.closeDrawerBtn.addEventListener('click', closeDrawer);

document.querySelectorAll('[data-drawer-tab]').forEach((btn) => {
  btn.addEventListener('click', () => {
    state.drawerTab = btn.dataset.drawerTab;
    syncDrawerTabs();
    syncZoneSwitcherState();
  });
});

document.querySelectorAll('[data-zone-subtab]').forEach((btn) => {
  btn.addEventListener('click', () => {
    state.zoneSubtab = btn.dataset.zoneSubtab;
    renderZonePanel();
  });
});

document.querySelectorAll('[data-vehicle-type]').forEach((btn) => {
  btn.addEventListener('click', () => {
    state.vehicleType = btn.dataset.vehicleType;
    persistState();
    syncAllCalculatorViews();
  });
});

dom.miniOpenCalcBtn.addEventListener('click', () => {
  state.drawerTab = 'calculator';
  syncDrawerTabs();
  syncZoneSwitcherState();
});

dom.clearCalculatorBtn.addEventListener('click', () => {
  if (state.selectedIds.length === 0) return;
  state.selectedIds = [];
  persistState();
  syncAllCalculatorViews();
  showToast('Kalkulačka bola vyprázdnená.');
});

dom.proceedBookingBtn.addEventListener('click', () => {
  openBookingModal();
});

function closeMobileMenu() {
  if (!dom.mobileMenu || dom.mobileMenu.classList.contains('hidden')) return;
  dom.mobileMenu.classList.add('hidden');
  dom.mobileMenuBtn?.setAttribute('aria-expanded', 'false');
}

function toggleMobileMenu() {
  if (!dom.mobileMenu) return;
  const isNowHidden = dom.mobileMenu.classList.toggle('hidden');
  dom.mobileMenuBtn?.setAttribute('aria-expanded', String(!isNowHidden));
}

function syncPartsButtonLabels(opened) {
  dom.togglePartsBtn?.classList.toggle('is-active', opened);
  const label = opened ? 'Zavrieť kapotu a dvere' : 'Otvoriť kapotu a dvere';
  if (dom.togglePartsLabel) dom.togglePartsLabel.textContent = label;
  if (dom.mobileToggleParts) dom.mobileToggleParts.textContent = label;
}

dom.mobileMenuBtn?.addEventListener('click', (event) => {
  event.stopPropagation();
  toggleMobileMenu();
});

document.addEventListener('click', (event) => {
  if (!dom.mobileMenu || dom.mobileMenu.classList.contains('hidden')) return;
  if (!dom.mobileMenu.contains(event.target) && event.target !== dom.mobileMenuBtn) {
    closeMobileMenu();
  }
});

dom.mobileNavDiagnostics?.addEventListener('click', () => {
  closeMobileMenu();
  openZone(state.activeZoneId || 'engine');
});

dom.mobileToggleParts?.addEventListener('click', () => {
  const opened = Boolean(carScene?.toggleOpenAllParts());
  syncPartsButtonLabels(opened);
  closeMobileMenu();
});

dom.mobileResetView?.addEventListener('click', () => {
  carScene?.resetView();
  syncPartsButtonLabels(false);
  syncZoneSwitcherState();
  closeMobileMenu();
});

dom.togglePartsBtn?.addEventListener('click', () => {
  const opened = Boolean(carScene?.toggleOpenAllParts());
  syncPartsButtonLabels(opened);
});

dom.resetViewBtn?.addEventListener('click', () => {
  carScene?.resetView();
  syncPartsButtonLabels(false);
  syncZoneSwitcherState();
});

// Modals
document.querySelectorAll('[data-open-modal]').forEach((btn) => {
  btn.addEventListener('click', () => {
    closeMobileMenu();
    const id = btn.dataset.openModal;
    if (id === 'catalog-modal') renderCatalogGrid(dom.catalogSearchInput.value);
    openModal(id);
  });
});

document.querySelectorAll('[data-close-modal]').forEach((btn) => {
  btn.addEventListener('click', () => {
    const modal = btn.closest('.modal-backdrop');
    if (modal) {
      modal.classList.add('hidden');
    } else {
      closeAllModals();
    }
  });
});

document.querySelectorAll('.modal-backdrop').forEach((backdrop) => {
  backdrop.addEventListener('click', (event) => {
    if (event.target === backdrop) backdrop.classList.add('hidden');
  });
});

// Booking submit & confirmation buttons
dom.bookingForm.addEventListener('submit', handleBookingSubmit);

dom.confirmCopyBtn.addEventListener('click', async () => {
  const ok = await copyText(state.lastOrderText);
  showToast(
    ok ? 'Súhrn objednávky bol skopírovaný do schránky.' : 'Kopírovanie zlyhalo.',
    ok ? 'info' : 'error'
  );
});

dom.confirmMailtoBtn.addEventListener('click', () => {
  const mailtoUrl = `mailto:${COMPANY_INFO.email}?subject=${encodeURIComponent(state.lastOrderSubject)}&body=${encodeURIComponent(state.lastOrderText)}`;
  window.location.href = mailtoUrl;
});

dom.confirmDoneBtn.addEventListener('click', () => {
  closeAllModals();
  closeDrawer();
});

// Catalog search
dom.catalogSearchInput.addEventListener('input', (event) => {
  renderCatalogGrid(event.target.value);
});

// Local GLB testing
dom.localGlbInput.addEventListener('change', async (event) => {
  const file = event.target.files?.[0];
  if (!file || !carScene) return;
  try {
    dom.sceneLoader.classList.remove('is-done');
    await carScene.loadLocalGlbFile(file);
    closeAllModals();
  } catch (error) {
    dom.sceneLoader.classList.add('is-done');
    showToast('Vybraný súbor sa nepodarilo načítať ako platný 3D model (.glb/.gltf).', 'error');
    console.error(error);
  } finally {
    event.target.value = '';
  }
});

dom.restoreProceduralBtn.addEventListener('click', () => {
  carScene?.mountProceduralCar();
  closeAllModals();
  showToast('Obnovený vstavaný interaktívny 3D model.');
});

// Keyboard shortcuts (Escape, R = reset view)
document.addEventListener('keydown', (event) => {
  const tag = document.activeElement?.tagName;
  const isTyping = tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT';

  if (event.key === 'Escape') {
    if (dom.mobileMenu && !dom.mobileMenu.classList.contains('hidden')) {
      closeMobileMenu();
      return;
    }
    if (closeTopModal()) {
      return;
    }
    if (state.drawerOpen) {
      closeDrawer();
    }
    return;
  }

  if (isTyping) return;

  if (event.key === 'r' || event.key === 'R') {
    carScene?.resetView();
    syncPartsButtonLabels(false);
  }
});
