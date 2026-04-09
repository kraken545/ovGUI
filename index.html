<!DOCTYPE html>
<html lang="nl">
<head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <meta name="description" content="OV-Chipkaart Simulator — Reis slim door Nederland met het OV systeem." />
    <title>OV-Chipkaart | Reis Slim Door Nederland</title>
    <link rel="preconnect" href="https://fonts.googleapis.com" />
    <link href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800&display=swap" rel="stylesheet" />
    <link rel="stylesheet" href="style.css" />
</head>
<body>

  <!-- ===== BACKGROUND BLOBS ===== -->
  <div class="bg-blob blob-1"></div>
  <div class="bg-blob blob-2"></div>
  <div class="bg-blob blob-3"></div>

  <!-- ===== HEADER ===== -->
  <header class="header">
    <div class="header-inner">
      <div class="logo">
        <div class="logo-icon">
          <svg viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg">
            <circle cx="20" cy="20" r="19" stroke="currentColor" stroke-width="2"/>
            <path d="M14 20h12M20 14l6 6-6 6" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>
          </svg>
        </div>
        <span class="logo-text">OV<strong>Kaart</strong></span>
      </div>
      <div class="header-status">
        <span class="status-dot" id="statusDot"></span>
        <span class="status-label" id="statusLabel">Niet ingecheckt</span>
      </div>
    </div>
  </header>

  <!-- ===== MAIN LAYOUT ===== -->
  <main class="main-layout">

    <!-- LEFT: CARD PANEL -->
    <section class="card-panel">
      <div class="ov-card" id="ovCard">
        <div class="card-chip">
          <div class="chip-square"></div>
        </div>
        <div class="card-top-row">
          <span class="card-brand">OV-chipkaart</span>
          <div class="card-wave">
            <svg viewBox="0 0 32 32" fill="none"><path d="M8 16a8 8 0 0 0 8 8 8 8 0 0 0 8-8 8 8 0 0 0-8-8" stroke="currentColor" stroke-width="2.5" stroke-linecap="round"/><path d="M14 16a2 2 0 0 0 2 2 2 2 0 0 0 2-2 2 2 0 0 0-2-2" stroke="currentColor" stroke-width="2.5" stroke-linecap="round"/></svg>
          </div>
        </div>
        <div class="card-saldo-section">
          <p class="card-saldo-label">Huidig Saldo</p>
          <p class="card-saldo-amount" id="cardSaldo">€ 0,00</p>
        </div>
        <div class="card-bottom-row">
          <div>
            <p class="card-micro-label">Kaartnummer</p>
            <p class="card-number" id="cardNumber">NL·0000·0000·0000</p>
          </div>
          <div class="card-status-badge" id="cardStatusBadge">
            <span>Geldig</span>
          </div>
        </div>
        <div class="card-hologram"></div>
      </div>

      <!-- TRIP INFO PANEL -->
      <div class="trip-info-panel" id="tripInfoPanel">
        <div class="trip-info-header">
          <svg viewBox="0 0 24 24" fill="none"><path d="M12 2L12 6M12 18L12 22M2 12L6 12M18 12L22 12" stroke="currentColor" stroke-width="2" stroke-linecap="round"/><circle cx="12" cy="12" r="4" stroke="currentColor" stroke-width="2"/></svg>
          <span>Reis Informatie</span>
        </div>
        <div class="trip-info-row">
          <span>Van</span><strong>Nijmegen</strong>
        </div>
        <div class="trip-info-row">
          <span>Naar</span><strong id="tripDestination">—</strong>
        </div>
        <div class="trip-info-row">
          <span>Vervoer</span><strong id="tripVervoer">—</strong>
        </div>
        <div class="trip-info-row">
          <span>Instaptarief</span><strong>€ 10,00</strong>
        </div>
        <div class="trip-info-row highlight">
          <span>Status</span><strong id="tripStatus">Wacht op inchecken</strong>
        </div>
      </div>
    </section>

    <!-- RIGHT: ACTION PANEL -->
    <section class="action-panel">

      <!-- TOAST NOTIFICATION -->
      <div class="toast" id="toast">
        <span class="toast-icon" id="toastIcon">✓</span>
        <span id="toastMsg">Bericht</span>
      </div>

      <!-- TITLE -->
      <div class="action-header">
        <h1>OV Kiosk</h1>
        <p>Beheer je OV-chipkaart eenvoudig en snel</p>
      </div>

      <!-- TABS -->
      <div class="tabs" role="tablist">
        <button class="tab active" id="tab-saldo" role="tab" onclick="switchTab('saldo')">💳 Saldo</button>
        <button class="tab" id="tab-reis" role="tab" onclick="switchTab('reis')">🚂 Reis</button>
        <button class="tab" id="tab-history" role="tab" onclick="switchTab('history')">📋 Geschiedenis</button>
      </div>

      <!-- ===== TAB: SALDO ===== -->
      <div class="tab-content active" id="tab-content-saldo">

        <div class="info-grid">
          <div class="info-card">
            <div class="info-card-icon">💰</div>
            <div>
              <p class="info-card-label">Huidig Saldo</p>
              <p class="info-card-value" id="saldoDisplay">€ 0,00</p>
            </div>
          </div>
          <div class="info-card">
            <div class="info-card-icon">🔄</div>
            <div>
              <p class="info-card-label">Status</p>
              <p class="info-card-value" id="checkInStatusDisplay">Niet ingecheckt</p>
            </div>
          </div>
        </div>

        <div class="form-group">
          <label class="form-label" for="saldoInput">Saldo Toevoegen</label>
          <div class="input-row">
            <div class="input-wrapper">
              <span class="input-prefix">€</span>
              <input type="number" id="saldoInput" class="input-field" min="1" max="150" placeholder="0,00" />
            </div>
            <button class="btn btn-primary" id="btnAddSaldo" onclick="addSaldo()">
              <svg viewBox="0 0 24 24" fill="none"><path d="M12 5v14M5 12h14" stroke="currentColor" stroke-width="2.5" stroke-linecap="round"/></svg>
              Opladen
            </button>
          </div>
          <div class="quick-amounts">
            <span class="quick-amount-label">Snel opladen:</span>
            <button class="quick-btn" onclick="setAmount(10)">€ 10</button>
            <button class="quick-btn" onclick="setAmount(20)">€ 20</button>
            <button class="quick-btn" onclick="setAmount(50)">€ 50</button>
            <button class="quick-btn" onclick="setAmount(100)">€ 100</button>
          </div>
        </div>

        <div class="progress-section">
          <div class="progress-header">
            <span>Saldo niveau</span>
            <span id="progressLabel">0%</span>
          </div>
          <div class="progress-bar-track">
            <div class="progress-bar-fill" id="progressBar" style="width:0%"></div>
          </div>
          <p class="progress-hint">Maximum saldo: € 150,00</p>
        </div>

      </div>

      <!-- ===== TAB: REIS ===== -->
      <div class="tab-content hidden" id="tab-content-reis">

        <div class="location-banner">
          <div class="location-icon">📍</div>
          <div>
            <p class="location-label">Huidige Locatie</p>
            <p class="location-name">Nijmegen Centraal</p>
          </div>
        </div>

        <div class="form-group">
          <label class="form-label">Kies je Bestemming</label>
          <div class="station-grid" id="stationGrid">
            <!-- populated by JS -->
          </div>
        </div>

        <div class="vervoer-section">
          <label class="form-label">Vervoersmiddel</label>
          <div class="vervoer-grid">
            <div class="vervoer-card active" id="vt-trein" onclick="selectVervoer('trein', this)">
              <div class="vervoer-icon">🚂</div>
              <p class="vervoer-name">Trein</p>
              <p class="vervoer-tarief">€ 3,00 /km</p>
            </div>
            <div class="vervoer-card" id="vt-bus" onclick="selectVervoer('bus', this)">
              <div class="vervoer-icon">🚌</div>
              <p class="vervoer-name">Bus</p>
              <p class="vervoer-tarief">€ 5,00 /km</p>
            </div>
            <div class="vervoer-card" id="vt-fiets" onclick="selectVervoer('fiets', this)">
              <div class="vervoer-icon">🚲</div>
              <p class="vervoer-name">OV-Fiets</p>
              <p class="vervoer-tarief">€ 2,00 /km</p>
            </div>
          </div>
        </div>

        <div class="reis-cost-preview" id="reisCostPreview">
          <div class="cost-row">
            <span>Instaptarief (retour)</span>
            <strong>€ 10,00</strong>
          </div>
          <div class="cost-row">
            <span>Reiskosten</span>
            <strong id="costKm">— km × — €</strong>
          </div>
          <div class="cost-row total">
            <span>Totaal geschat</span>
            <strong id="costTotal">Selecteer bestemming</strong>
          </div>
        </div>

        <div class="checkin-actions">
          <button class="btn btn-success btn-lg" id="btnInchecken" onclick="inchecken()">
            <svg viewBox="0 0 24 24" fill="none"><path d="M5 12h14M13 6l6 6-6 6" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/></svg>
            Inchecken
          </button>
          <button class="btn btn-danger btn-lg" id="btnUitchecken" onclick="uitchecken()" disabled>
            <svg viewBox="0 0 24 24" fill="none"><path d="M19 12H5M11 18l-6-6 6-6" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/></svg>
            Uitchecken
          </button>
        </div>

      </div>

      <!-- ===== TAB: HISTORY ===== -->
      <div class="tab-content hidden" id="tab-content-history">
        <div class="history-header">
          <p class="form-label">Recente Transacties</p>
          <button class="btn-ghost" onclick="clearHistory()">Wissen</button>
        </div>
        <div class="history-list" id="historyList">
          <div class="history-empty">
            <div class="empty-icon">📭</div>
            <p>Geen transacties gevonden</p>
            <p class="empty-sub">Voeg saldo toe of maak een reis om te beginnen</p>
          </div>
        </div>
      </div>

    </section>
  </main>

  <!-- ===== FOOTER ===== -->
  <footer class="footer">
    <p>OV-Chipkaart Simulator &copy; 2026 · Gebouwd als leeropdracht (Elian) · Nederland 🇳🇱</p>
  </footer>

  <script src="app.js"></script>
</body>
</html>
