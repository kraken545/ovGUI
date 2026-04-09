/* ============================================================
   OV-Chipkaart Simulator — app.js
   Lógica portada directamente de las clases Java:
     · Kaart.java       → class Kaart
     · Paal.java        → class Paal
     · Laadpaal.java    → class Laadpaal
     · Vervoer_type.java → class VervoerType
   ============================================================ */

'use strict';

/* ══════════════════════════════════════════════
   CLASE: Kaart  (equivalente a Kaart.java)
   Representa la tarjeta OV del usuario
   ══════════════════════════════════════════════ */
class Kaart {
  #saldo = 0;
  #geldig = true;      // si la tarjeta es válida
  #nummer = null;      // número de tarjeta
  #ingechecked = false;    // si está chequeado

  getSaldo() { return this.#saldo; }
  setSaldo(saldo) { this.#saldo = saldo; }

  getNummer() { return this.#nummer; }
  setKaartnummer(nummer) { this.#nummer = nummer; }

  getGeldig() { return this.#geldig; }
  setGelding(x) { this.#geldig = x; }

  getIngechecked() { return this.#ingechecked; }
  setIngechecked(status) { this.#ingechecked = status; }
}

/* ══════════════════════════════════════════════
   CLASE: Laadpaal  (equivalente a Laadpaal.java)
   Kiosk de carga de saldo
   ══════════════════════════════════════════════ */
class Laadpaal {
  addSaldo(kaart, saldo) {
    const saldoOud = kaart.getSaldo();
    kaart.setSaldo(saldoOud + saldo);
  }
}

/* ══════════════════════════════════════════════
   CLASE: Paal  (equivalente a Paal.java)
   Poste de inchecken/uitchecken
   ══════════════════════════════════════════════ */
class Paal {
  #instaptarief = 10.0;   // tarifa de entrada (reserva)

  getInstaptarief() { return this.#instaptarief; }

  /**
   * incheken — Verifica validez y saldo, descuenta instaptarief
   * Retorna: { ok: bool, message: string }
   */
  incheken(kaart) {
    if (!kaart.getGeldig()) {
      return { ok: false, message: 'Je pas is niet geldig!' };
    }
    if (kaart.getIngechecked()) {
      return { ok: false, message: 'Je bent al ingecheckt!' };
    }
    if (kaart.getSaldo() < this.#instaptarief) {
      return { ok: false, message: `Onvoldoende saldo! Minimaal €${this.#instaptarief.toFixed(2)} nodig.` };
    }

    kaart.setSaldo(kaart.getSaldo() - this.#instaptarief);
    kaart.setIngechecked(true);
    return { ok: true, message: 'Welkom! Je bent ingecheckt ✓' };
  }

  /**
   * uitchecken — Devuelve el instaptarief (lógica Java original)
   * Retorna: { ok: bool, message: string }
   */
  uitchecken(kaart) {
    if (!kaart.getIngechecked()) {
      return { ok: false, message: 'Je bent niet ingecheckt!' };
    }

    // Devuelve el instaptarief (Java original)
    kaart.setSaldo(kaart.getSaldo() + this.#instaptarief);
    kaart.setIngechecked(false);
    return { ok: true, message: 'Fijne dag verder! Je bent uitgecheckt ✓' };
  }
}

/* ══════════════════════════════════════════════
   CLASE: VervoerType  (equivalente a Vervoer_type.java)
   Tipos de transporte + estaciones
   ══════════════════════════════════════════════ */
class VervoerType {
  // Tarifas por km (Java original)
  #tariefBus = 5;
  #tariefTrein = 3;
  #tariefFiets = 2;

  // Datos de estaciones (Java original: stations[] + km[])
  stations = [
    { naam: 'Arnhem', km: 13 },
    { naam: 'Amsterdam', km: 10 },
    { naam: 'Eindhoven', km: 14 },
    { naam: 'Den Haag', km: 15 },
    { naam: 'Utrecht', km: 17 },
  ];

  destination = null;
  selectedVervoer = 'trein';

  getBus() { return this.#tariefBus; }
  getFiets() { return this.#tariefFiets; }
  getTrein() { return this.#tariefTrein; }

  getTarief(type) {
    if (type === 'bus') return this.#tariefBus;
    if (type === 'fiets') return this.#tariefFiets;
    return this.#tariefTrein;
  }

  getchoose(stationeind) {
    // índice 0-based (en Java era 1-based con switch/case)
    if (stationeind >= 0 && stationeind < this.stations.length) {
      this.destination = this.stations[stationeind];
    }
  }

  /**
   * Calcula el coste estimado del viaje
   * Retorna: { km, tarief, bedrag }
   */
  calcKosten(type) {
    if (!this.destination) return null;
    const tarief = this.getTarief(type);
    const km = this.destination.km;
    return { km, tarief, bedrag: km * tarief };
  }
}

/* ══════════════════════════════════════════════
   INSTANCIAS GLOBALES (como en Main.java)
   ══════════════════════════════════════════════ */
const kaart01 = new Kaart();
const laadpaal = new Laadpaal();
const verwerkt = new Paal();
const vervoer = new VervoerType();

// Historial de transacciones
let history = [];

// Estado: qué vervoer está seleccionado
let selectedVervoerType = 'trein';
let selectedStationIdx = null;

/* ══════════════════════════════════════════════
   INICIALIZACIÓN
   ══════════════════════════════════════════════ */
document.addEventListener('DOMContentLoaded', () => {
  // Genera número de tarjeta aleatorio
  const randomNum = () => Math.floor(1000 + Math.random() * 9000);
  const cardNum = `NL·${randomNum()}·${randomNum()}·${randomNum()}`;
  kaart01.setKaartnummer(cardNum);
  document.getElementById('cardNumber').textContent = cardNum;

  // Renderizar estaciones
  renderStations();

  // Actualizar UI inicial
  updateUI();
});

/* ══════════════════════════════════════════════
   RENDER: Estaciones
   ══════════════════════════════════════════════ */
function renderStations() {
  const grid = document.getElementById('stationGrid');
  grid.innerHTML = '';

  vervoer.stations.forEach((station, idx) => {
    const btn = document.createElement('button');
    btn.className = 'station-btn';
    btn.id = `station-${idx}`;
    btn.innerHTML = `
      <span>${station.naam}</span>
      <span class="station-km">${station.km} km</span>
    `;
    btn.onclick = () => selectStation(idx, btn);
    grid.appendChild(btn);
  });
}

/* ══════════════════════════════════════════════
   ACCIÓN: Seleccionar estación
   ══════════════════════════════════════════════ */
function selectStation(idx, btn) {
  // Quitar selección previa
  document.querySelectorAll('.station-btn').forEach(b => b.classList.remove('selected'));
  btn.classList.add('selected');

  selectedStationIdx = idx;
  vervoer.getchoose(idx);
  updateCostPreview();

  // Actualizar panel de info de viaje
  document.getElementById('tripDestination').textContent = vervoer.stations[idx].naam;
}

/* ══════════════════════════════════════════════
   ACCIÓN: Seleccionar tipo de vervoer
   ══════════════════════════════════════════════ */
function selectVervoer(type, el) {
  document.querySelectorAll('.vervoer-card').forEach(c => c.classList.remove('active'));
  el.classList.add('active');
  selectedVervoerType = type;
  vervoer.selectedVervoer = type;

  // Actualizar panel de info
  const icons = { trein: '🚂 Trein', bus: '🚌 Bus', fiets: '🚲 OV-Fiets' };
  document.getElementById('tripVervoer').textContent = icons[type] || type;

  updateCostPreview();
}

/* ══════════════════════════════════════════════
   ACCIÓN: Calcular y mostrar coste estimado
   ══════════════════════════════════════════════ */
function updateCostPreview() {
  const kosten = vervoer.calcKosten(selectedVervoerType);
  const costKm = document.getElementById('costKm');
  const costTotal = document.getElementById('costTotal');

  if (!kosten) {
    costKm.textContent = '— km × — €';
    costTotal.textContent = 'Selecteer bestemming';
    return;
  }

  const instap = verwerkt.getInstaptarief();
  const totaal = kosten.bedrag;

  costKm.textContent = `${kosten.km} km × €${kosten.tarief.toFixed(2)}`;
  costTotal.textContent = `€ ${totaal.toFixed(2)}`;
}

/* ══════════════════════════════════════════════
   ACCIÓN: Añadir saldo (Laadpaal.addSaldo)
   ══════════════════════════════════════════════ */
function addSaldo() {
  const input = document.getElementById('saldoInput');
  const amount = parseFloat(input.value);

  if (!amount || amount <= 0) {
    showToast('Voer een geldig bedrag in', 'error', '⚠');
    shakeInput(input);
    return;
  }
  if (kaart01.getSaldo() + amount > 2000) {
    showToast('Maximum saldo is €2000,00', 'warn', '⚠');
    shakeInput(input);
    return;
  }

  laadpaal.addSaldo(kaart01, amount);
  addHistoryItem('saldo', `Saldo opgeladen`, `+€ ${amount.toFixed(2)}`, 'positive');
  input.value = '';
  updateUI();
  showToast(`€ ${amount.toFixed(2)} succesvol opgeladen!`, 'success', '💳');
}

/* ══════════════════════════════════════════════
   ACCIÓN: Inchecken (Paal.incheken)
   ══════════════════════════════════════════════ */
function inchecken() {
  if (selectedStationIdx === null) {
    showToast('Kies eerst een bestemming!', 'error', '📍');
    return;
  }

  const result = verwerkt.incheken(kaart01);

  if (result.ok) {
    addHistoryItem('inchecken', `Ingecheckt → ${vervoer.destination.naam}`, `-€ ${verwerkt.getInstaptarief().toFixed(2)} (instapt.)`, 'negative');
    showToast(result.message, 'success', '✓');
  } else {
    showToast(result.message, 'error', '✗');
  }

  updateUI();
}

/* ══════════════════════════════════════════════
   ACCIÓN: Uitchecken (Paal.uitchecken)
   ══════════════════════════════════════════════ */
function uitchecken() {
  const result = verwerkt.uitchecken(kaart01);

  if (result.ok) {
    // Calcular y descontar el coste real del viaje
    const kosten = vervoer.calcKosten(selectedVervoerType);
    let reisBedrag = 0;

    if (kosten) {
      reisBedrag = kosten.bedrag;
      // Descontar el coste real (el instaptarief ya fue devuelto por Paal)
      if (kaart01.getSaldo() >= reisBedrag) {
        kaart01.setSaldo(kaart01.getSaldo() - reisBedrag);
        addHistoryItem('uitchecken', `Uitgecheckt ← ${vervoer.destination?.naam ?? 'Onbekend'}`, `-€ ${reisBedrag.toFixed(2)} (reis)`, 'negative');
      } else {
        addHistoryItem('uitchecken', `Uitgecheckt (onvoldoende saldo)`, '€ 0,00', 'neutral');
      }
    } else {
      addHistoryItem('uitchecken', 'Uitgecheckt', '+€ 10,00 (restituut)', 'positive');
    }

    // Reset station selection
    document.querySelectorAll('.station-btn').forEach(b => b.classList.remove('selected'));
    selectedStationIdx = null;
    vervoer.destination = null;
    document.getElementById('tripDestination').textContent = '—';
    document.getElementById('tripVervoer').textContent = '—';

    showToast(result.message, 'success', '✓');
  } else {
    showToast(result.message, 'error', '✗');
  }

  updateUI();
}

/* ══════════════════════════════════════════════
   ACCIÓN: Monto rápido
   ══════════════════════════════════════════════ */
function setAmount(amount) {
  document.getElementById('saldoInput').value = amount;
  document.getElementById('saldoInput').focus();
}

/* ══════════════════════════════════════════════
   NAVEGACIÓN: Tabs
   ══════════════════════════════════════════════ */
function switchTab(tab) {
  document.querySelectorAll('.tab').forEach(t => t.classList.remove('active'));
  document.querySelectorAll('.tab-content').forEach(c => {
    c.classList.remove('active');
    c.classList.add('hidden');
  });

  document.getElementById(`tab-${tab}`).classList.add('active');
  const content = document.getElementById(`tab-content-${tab}`);
  content.classList.remove('hidden');
  content.classList.add('active');

  // Actualizar historial al entrar
  if (tab === 'history') renderHistory();
}

/* ══════════════════════════════════════════════
   HISTORY helpers
   ══════════════════════════════════════════════ */
function addHistoryItem(type, title, amount, amountClass) {
  const icons = { saldo: '💳', inchecken: '🟢', uitchecken: '🔴' };
  history.unshift({
    type, title, amount, amountClass,
    icon: icons[type] ?? '📝',
    time: new Date().toLocaleTimeString('nl-NL', { hour: '2-digit', minute: '2-digit' })
  });
  renderHistory();
}

function renderHistory() {
  const list = document.getElementById('historyList');
  if (history.length === 0) {
    list.innerHTML = `
      <div class="history-empty">
        <div class="empty-icon">📭</div>
        <p>Geen transacties gevonden</p>
        <p class="empty-sub">Voeg saldo toe of maak een reis om te beginnen</p>
      </div>`;
    return;
  }

  list.innerHTML = history.map(item => `
    <div class="history-item">
      <span class="history-item-icon">${item.icon}</span>
      <div class="history-item-info">
        <p class="history-item-title">${item.title}</p>
        <p class="history-item-time">${item.time}</p>
      </div>
      <span class="history-item-amount ${item.amountClass}">${item.amount}</span>
    </div>
  `).join('');
}

function clearHistory() {
  history = [];
  renderHistory();
  showToast('Geschiedenis gewist', 'success', '🗑');
}

/* ══════════════════════════════════════════════
   TOAST NOTIFICATION
   ══════════════════════════════════════════════ */
let toastTimer = null;
function showToast(msg, type = 'success', icon = '✓') {
  const toast = document.getElementById('toast');
  const toastMsg = document.getElementById('toastMsg');
  const toastIcon = document.getElementById('toastIcon');

  clearTimeout(toastTimer);

  toast.className = `toast ${type}`;
  toastMsg.textContent = msg;
  toastIcon.textContent = icon;

  // Forzar reflow para re-trigger animación
  void toast.offsetWidth;
  toast.classList.add('show');

  toastTimer = setTimeout(() => toast.classList.remove('show'), 3200);
}

/* ══════════════════════════════════════════════
   SHAKE ANIMATION (feedback de error en inputs)
   ══════════════════════════════════════════════ */
function shakeInput(el) {
  el.style.animation = 'none';
  void el.offsetWidth;
  el.style.animation = 'shake 0.4s ease';
  el.addEventListener('animationend', () => { el.style.animation = ''; }, { once: true });
}

// Añadir keyframe shake via JS (para no polucionar el CSS)
const shakeStyle = document.createElement('style');
shakeStyle.textContent = `
  @keyframes shake {
    0%,100% { transform: translateX(0); }
    20%     { transform: translateX(-8px); }
    40%     { transform: translateX(8px); }
    60%     { transform: translateX(-5px); }
    80%     { transform: translateX(5px); }
  }
`;
document.head.appendChild(shakeStyle);

/* ══════════════════════════════════════════════
   UPDATE UI — Sincroniza todo el estado de Kaart
   con todos los elementos visuales
   ══════════════════════════════════════════════ */
function updateUI() {
  const saldo = kaart01.getSaldo();
  const ingechecked = kaart01.getIngechecked();
  const geldig = kaart01.getGeldig();
  const maxSaldo = 150;

  // ── Saldo display
  const fmt = (n) => `€ ${n.toFixed(2).replace('.', ',')}`;
  document.getElementById('cardSaldo').textContent = fmt(saldo);
  document.getElementById('saldoDisplay').textContent = fmt(saldo);

  // ── Progress bar
  const pct = Math.min((saldo / maxSaldo) * 100, 100);
  document.getElementById('progressBar').style.width = `${pct}%`;
  document.getElementById('progressLabel').textContent = `${Math.round(pct)}%`;

  // ── Check-in status en info-card
  const statusEl = document.getElementById('checkInStatusDisplay');
  statusEl.textContent = ingechecked ? '✓ Ingecheckt' : 'Niet ingecheckt';
  statusEl.style.color = ingechecked ? 'var(--ov-green)' : 'var(--text-primary)';

  // ── Kaart status badge
  const badge = document.getElementById('cardStatusBadge');
  badge.querySelector('span').textContent = geldig ? 'Geldig' : 'Ongeldig';
  badge.style.background = geldig
    ? 'rgba(34,197,94,0.25)'
    : 'rgba(239,68,68,0.25)';

  // ── Header status dot + label
  const dot = document.getElementById('statusDot');
  const label = document.getElementById('statusLabel');
  dot.className = ingechecked ? 'status-dot checked-in' : 'status-dot';
  label.textContent = ingechecked ? 'Ingecheckt' : 'Niet ingecheckt';

  // ── Trip status in trip-info panel
  document.getElementById('tripStatus').textContent = ingechecked
    ? '🟢 Reis actief'
    : 'Wacht op inchecken';

  // ── Knoppen inchecken / uitchecken
  const btnIn = document.getElementById('btnInchecken');
  const btnOut = document.getElementById('btnUitchecken');
  btnIn.disabled = ingechecked;           // niet inchecken als al ingecheck
  btnOut.disabled = !ingechecked;          // alleen uitchecken als ingecheckt

  // ── Kaart visuele animatie bij check-in
  const card = document.getElementById('ovCard');
  if (ingechecked) {
    card.style.boxShadow = `
      0 24px 64px rgba(0,0,0,0.6),
      0 0 0 1px rgba(255,255,255,0.15) inset,
      0 0 80px rgba(34,197,94,0.4)
    `;
  } else {
    card.style.boxShadow = `
      0 24px 64px rgba(0,0,0,0.6),
      0 0 0 1px rgba(255,255,255,0.15) inset,
      0 0 60px rgba(0,102,204,0.4)
    `;
  }
}
