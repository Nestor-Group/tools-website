/* =====================================================================
 * 65plus – AOW-bedragen tool (bruto/netto per maand, met historiek)
 * Eén zelfstandig bestand. Sluit overal in met:
 *
 *   <div id="aow-bedragen-tool"></div>
 *   <script src="https://nestor-group.github.io/tools-website/aow-bedragen.js" defer></script>
 *
 * Nieuwe bedragen (elk januari en juli)? Zet een nieuwe periode BOVENAAN in CONFIG.perioden,
 * met huidig: true, haal huidig weg bij de vorige periode en pas titel en periodeLabel aan.
 * De logica eronder hoef je normaal niet aan te raken.
 * ===================================================================== */
(function () {
  "use strict";

  /* ------------------------------------------------------------------ *
   *  CONFIG — teksten en bedragen (bron: SVB, overgenomen uit 65plus.nl)
   * ------------------------------------------------------------------ */
  var CONFIG = {
    mountId: "aow-bedragen-tool",

    titel: "AOW-bedragen 2027",
    intro: "Bruto en netto per maand — exacte bedragen van svb.nl",
    periodeLabel: "vanaf 1 januari 2027",

    // Per periode, per maand. samen = gehuwd/samenwonend (per persoon), alleen = woont alleen.
    // bruto, nettoMet / nettoZonder (met/zonder loonheffingskorting), vak = vakantiegeld bruto per maand,
    // zvw = bijdrage Zvw (bruto - nettoMet), lhf = loonheffing zonder korting (nettoMet - nettoZonder).
    perioden: [
      {
        periode: "jan – jun 2027", huidig: true,
        samen:  { bruto: 1163.36, lhf: 208.25, zvw:  58.40, zvwPerc: 5.02, nettoMet: 1104.96, nettoZonder:  896.71, vak:  79.87 },
        alleen: { bruto: 1697.79, lhf: 304.33, zvw:  85.22, zvwPerc: 5.02, nettoMet: 1612.57, nettoZonder: 1308.24, vak: 111.81 }
      },
      {
        periode: "jul – dec 2026",
        samen:  { bruto: 1139.39, lhf: 203.17, zvw:  55.26, zvwPerc: 4.85, nettoMet: 1084.13, nettoZonder:  880.96, vak:  74.85 },
        alleen: { bruto: 1662.16, lhf: 296.33, zvw:  80.61, zvwPerc: 4.85, nettoMet: 1581.55, nettoZonder: 1285.22, vak: 104.78 }
      },
      {
        periode: "jan – jun 2026",
        samen:  { bruto: 1122.12, lhf: 200.00, zvw:  54.42, zvwPerc: 4.85, nettoMet: 1067.70, nettoZonder:  867.70, vak:  76.10 },
        alleen: { bruto: 1637.57, lhf: 291.50, zvw:  79.42, zvwPerc: 4.85, nettoMet: 1558.15, nettoZonder: 1266.65, vak: 106.55 }
      },
      {
        periode: "jul – dec 2025",
        samen:  { bruto: 1103.97, lhf: 197.50, zvw:  58.06, zvwPerc: 5.26, nettoMet: 1045.91, nettoZonder:  848.41, vak:  71.71 },
        alleen: { bruto: 1612.44, lhf: 288.67, zvw:  84.81, zvwPerc: 5.26, nettoMet: 1527.63, nettoZonder: 1238.96, vak: 100.39 }
      },
      {
        periode: "jan – jun 2025",
        samen:  { bruto: 1081.50, lhf: 193.50, zvw:  56.88, zvwPerc: 5.26, nettoMet: 1024.62, nettoZonder:  831.12, vak:  73.18 },
        alleen: { bruto: 1580.92, lhf: 283.00, zvw:  83.15, zvwPerc: 5.26, nettoMet: 1497.77, nettoZonder: 1214.77, vak: 102.46 }
      },
      {
        periode: "jul – dec 2024",
        samen:  { bruto: 1068.58, lhf: 191.25, zvw:  56.21, zvwPerc: 5.26, nettoMet: 1012.37, nettoZonder:  821.12, vak:  72.28 },
        alleen: { bruto: 1561.61, lhf: 279.58, zvw:  82.14, zvwPerc: 5.26, nettoMet: 1479.47, nettoZonder: 1199.89, vak: 101.36 }
      },
      {
        periode: "jan – jun 2024",
        samen:  { bruto: 1053.20, lhf: 188.42, zvw:  55.40, zvwPerc: 5.26, nettoMet:  997.80, nettoZonder:  809.38, vak:  71.30 },
        alleen: { bruto: 1538.31, lhf: 275.25, zvw:  80.91, zvwPerc: 5.26, nettoMet: 1457.40, nettoZonder: 1182.15, vak:  99.98 }
      },
      {
        periode: "jul – dec 2023",
        samen:  { bruto:  993.16, lhf: 188.33, zvw:  53.92, zvwPerc: 5.43, nettoMet:  939.24, nettoZonder:  750.91, vak:  54.34 },
        alleen: { bruto: 1458.39, lhf: 276.25, zvw:  79.19, zvwPerc: 5.43, nettoMet: 1379.20, nettoZonder: 1102.95, vak:  93.36 }
      },
      {
        periode: "jan – jun 2023",
        samen:  { bruto:  973.86, lhf: 184.92, zvw:  52.88, zvwPerc: 5.43, nettoMet:  920.98, nettoZonder:  736.06, vak:  51.25 },
        alleen: { bruto: 1430.80, lhf: 271.42, zvw:  77.69, zvwPerc: 5.43, nettoMet: 1353.11, nettoZonder: 1081.69, vak:  71.77 }
      },
      {
        periode: "jul – dec 2022",
        samen:  { bruto:  914.15, lhf: 175.08, zvw:  50.27, zvwPerc: 5.50, nettoMet:  863.88, nettoZonder:  688.80, vak:  49.51 },
        alleen: { bruto: 1334.94, lhf: 255.33, zvw:  73.42, zvwPerc: 5.50, nettoMet: 1261.52, nettoZonder: 1006.19, vak:  69.30 }
      },
      {
        periode: "jan – jun 2022",
        samen:  { bruto:  901.07, lhf: 172.50, zvw:  49.56, zvwPerc: 5.50, nettoMet:  851.51, nettoZonder:  679.01, vak:  48.67 },
        alleen: { bruto: 1316.77, lhf: 251.83, zvw:  72.42, zvwPerc: 5.50, nettoMet: 1244.35, nettoZonder:  992.52, vak:  68.36 }
      },
      {
        periode: "jul – dec 2021",
        samen:  { bruto:  889.70, lhf: 170.17, zvw:  51.15, zvwPerc: 5.75, nettoMet:  838.55, nettoZonder:  668.38, vak:  50.80 },
        alleen: { bruto: 1301.43, lhf: 249.67, zvw:  74.83, zvwPerc: 5.75, nettoMet: 1226.60, nettoZonder:  976.93, vak:  71.13 }
      },
      {
        periode: "jan – jun 2021",
        samen:  { bruto:  883.67, lhf: 169.33, zvw:  50.81, zvwPerc: 5.75, nettoMet:  832.86, nettoZonder:  663.53, vak:  51.37 },
        alleen: { bruto: 1292.50, lhf: 247.92, zvw:  74.31, zvwPerc: 5.75, nettoMet: 1218.19, nettoZonder:  970.27, vak:  71.93 }
      }
    ]
  };

  /* ------------------------------------------------------------------ *
   *  Vanaf hier: logica + styling. Normaal niet aanpassen.
   * ------------------------------------------------------------------ */

  var CSS = `
#svb-aow-wrapper {
    font-family: 'Plus Jakarta Sans', sans-serif;
    box-sizing: border-box;
    color: #1e293b;
    max-width: 680px;
    margin: 0 auto;
    padding: 2rem 1rem;
}
#svb-aow-wrapper * { box-sizing: border-box; margin: 0; padding: 0; }

#svb-aow-wrapper .aow-h1 {
    font-size: 1.6rem; font-weight: 900; color: #003761; line-height: 1.2; margin-bottom: 0.25rem;
}
#svb-aow-wrapper .aow-sub {
    font-size: 0.875rem; color: #64748b; margin-bottom: 1.5rem;
}

#svb-aow-wrapper .aow-grid {
    display: grid; grid-template-columns: 1fr 1fr; gap: 1rem; margin-bottom: 1.5rem;
}
@media (max-width: 520px) {
    #svb-aow-wrapper .aow-grid { grid-template-columns: 1fr; }
}

#svb-aow-wrapper .aow-card {
    background: white; border: 1px solid #e2e8f0; border-radius: 14px;
    overflow: hidden; box-shadow: 0 1px 3px rgba(0,0,0,0.06);
}
#svb-aow-wrapper .aow-card-header {
    background: #f8fafc; padding: 0.5rem 1rem; border-bottom: 1px solid #e2e8f0;
    font-size: 0.65rem; font-weight: 800; text-transform: uppercase;
    letter-spacing: 0.08em; color: #003761;
}
#svb-aow-wrapper .aow-card-body { padding: 0.875rem; display: flex; flex-direction: column; gap: 0.5rem; }

#svb-aow-wrapper .aow-radio {
    display: flex; align-items: flex-start; gap: 0.65rem; padding: 0.75rem 0.875rem;
    border: 2px solid #e2e8f0; border-radius: 10px; cursor: pointer;
    transition: border-color 0.15s, background 0.15s; background: white;
}
#svb-aow-wrapper .aow-radio:hover { border-color: #003761; background: #f8fafc; }
#svb-aow-wrapper .aow-radio.selected { border-color: #003761; box-shadow: 0 0 0 1px #003761; background: #eff6ff; }
#svb-aow-wrapper .aow-radio input[type="radio"] {
    accent-color: #003761; width: 1rem; height: 1rem; flex-shrink: 0; margin-top: 2px; cursor: pointer;
}
#svb-aow-wrapper .aow-radio-label { font-size: 0.875rem; font-weight: 600; color: #1e293b; display: block; }
#svb-aow-wrapper .aow-radio-sub   { font-size: 0.7rem; color: #94a3b8; display: block; margin-top: 1px; }

/* Bereken knop */
#svb-aow-wrapper .aow-btn-calc {
    width: 100%; padding: 1rem; background: #003761; color: white;
    border: none; border-radius: 12px; font-family: inherit;
    font-size: 1rem; font-weight: 800; cursor: pointer;
    display: flex; align-items: center; justify-content: center; gap: 0.5rem;
    transition: filter 0.15s, transform 0.1s;
    margin-bottom: 1.5rem; box-shadow: 0 4px 14px rgba(0,55,97,0.25);
}
#svb-aow-wrapper .aow-btn-calc:hover  { filter: brightness(1.12); }
#svb-aow-wrapper .aow-btn-calc:active { transform: scale(0.98); }

/* Resultaat */
#svb-aow-wrapper .aow-result {
    background: white; border: 4px solid #003761; border-radius: 20px;
    overflow: hidden; box-shadow: 0 8px 24px rgba(0,55,97,0.15);
    margin-bottom: 1.5rem;
    display: none; /* verborgen bij start */
}
#svb-aow-wrapper .aow-result-header {
    background: #003761; padding: 1.75rem 1.5rem; text-align: center;
}
#svb-aow-wrapper .aow-result-label {
    font-size: 0.6rem; font-weight: 800; text-transform: uppercase;
    letter-spacing: 0.18em; color: #FFD744; display: block; margin-bottom: 0.4rem;
}
#svb-aow-wrapper .aow-result-amount {
    font-size: 3rem; font-weight: 900; color: white; line-height: 1; display: block;
}
#svb-aow-wrapper .aow-result-period {
    font-size: 0.7rem; color: rgba(255,255,255,0.55); display: block; margin-top: 0.4rem; font-style: italic;
}
#svb-aow-wrapper .aow-result-body { padding: 1.5rem; }

#svb-aow-wrapper .aow-row {
    display: flex; justify-content: space-between; align-items: center;
    padding: 0.6rem 0; border-bottom: 1px solid #f1f5f9;
}
#svb-aow-wrapper .aow-row:last-child { border-bottom: none; }
#svb-aow-wrapper .aow-row-label      { font-size: 0.875rem; color: #64748b; }
#svb-aow-wrapper .aow-row-label.red  { color: #f87171; }
#svb-aow-wrapper .aow-row-value      { font-size: 0.875rem; font-weight: 700; color: #1e293b; }
#svb-aow-wrapper .aow-row-value.red  { color: #f87171; }

#svb-aow-wrapper .aow-totaal {
    display: flex; justify-content: space-between; align-items: center;
    background: #f8fafc; border-radius: 10px; padding: 0.75rem 1rem; margin-top: 0.75rem;
}
#svb-aow-wrapper .aow-totaal-label { font-size: 0.875rem; font-weight: 800; color: #003761; }
#svb-aow-wrapper .aow-totaal-value { font-size: 1.1rem; font-weight: 900; color: #003761; }

#svb-aow-wrapper .aow-vak {
    display: flex; justify-content: space-between; align-items: center;
    background: #fffbeb; border: 1px solid #fde68a; border-radius: 10px;
    padding: 0.75rem 1rem; margin-top: 0.75rem;
}
#svb-aow-wrapper .aow-vak-title { font-size: 0.65rem; font-weight: 800; text-transform: uppercase; letter-spacing: 0.07em; color: #92400e; display: block; }
#svb-aow-wrapper .aow-vak-sub   { font-size: 0.65rem; color: #b45309; display: block; margin-top: 2px; }
#svb-aow-wrapper .aow-vak-amount { font-size: 1.1rem; font-weight: 900; color: #92400e; }

#svb-aow-wrapper .aow-notitie {
    font-size: 0.7rem; color: #94a3b8; text-align: center; margin-top: 0.75rem;
    font-style: italic; line-height: 1.5;
}

/* Historisch blok */
#svb-aow-wrapper .aow-hist {
    background: white; border: 1px solid #e2e8f0; border-radius: 14px;
    overflow: hidden; box-shadow: 0 1px 3px rgba(0,0,0,0.06);
    display: none; /* verborgen bij start */
}
#svb-aow-wrapper .aow-hist-header {
    background: #f8fafc; padding: 0.75rem 1.25rem; border-bottom: 1px solid #e2e8f0;
    display: flex; justify-content: space-between; align-items: center;
}
#svb-aow-wrapper .aow-hist-title {
    font-size: 0.65rem; font-weight: 800; text-transform: uppercase; letter-spacing: 0.08em; color: #003761;
}
#svb-aow-wrapper .aow-hist-sub { font-size: 0.65rem; color: #94a3b8; font-weight: 600; }

/* Knop vorige bedragen */
#svb-aow-wrapper .aow-btn-hist {
    width: 100%; padding: 0.875rem; background: white; color: #003761;
    border: 2px solid #003761; border-radius: 12px; font-family: inherit;
    font-size: 0.875rem; font-weight: 800; cursor: pointer;
    display: none; /* verborgen bij start */
    align-items: center; justify-content: center; gap: 0.5rem;
    transition: background 0.15s, color 0.15s;
    margin-bottom: 1rem;
}
#svb-aow-wrapper .aow-btn-hist:hover { background: #003761; color: white; }

#svb-aow-wrapper .aow-table { width: 100%; border-collapse: collapse; font-size: 0.775rem; }
#svb-aow-wrapper .aow-table thead th {
    background: #003761; color: white; padding: 0.5rem 0.75rem;
    font-size: 0.65rem; font-weight: 700; text-transform: uppercase; letter-spacing: 0.04em;
    text-align: right;
}
#svb-aow-wrapper .aow-table thead th:first-child { text-align: left; }
#svb-aow-wrapper .aow-table tbody td {
    padding: 0.5rem 0.75rem; border-bottom: 1px solid #f1f5f9;
    color: #475569; text-align: right;
}
#svb-aow-wrapper .aow-table tbody td:first-child { text-align: left; color: #334155; font-weight: 500; }
#svb-aow-wrapper .aow-table tbody tr:nth-child(even) td { background: #f8fafc; }
#svb-aow-wrapper .aow-table tbody tr.huidig td { font-weight: 700; color: #003761 !important; background: #eff6ff !important; }
#svb-aow-wrapper .aow-table tbody tr:last-child td { border-bottom: none; }
#svb-aow-wrapper .aow-badge {
    font-size: 0.55rem; background: #003761; color: white;
    padding: 1px 5px; border-radius: 4px; vertical-align: middle; margin-left: 4px; font-weight: 700;
}
#svb-aow-wrapper .aow-bron {
    font-size: 0.65rem; color: #94a3b8; padding: 0.6rem 1.25rem; border-top: 1px solid #f1f5f9;
}
#svb-aow-wrapper .aow-bron a { color: #003761; font-weight: 600; text-decoration: none; }
#svb-aow-wrapper .aow-bron a:hover { text-decoration: underline; }
`;

  var MARKUP = `<div id="svb-aow-wrapper"><h1 class="aow-h1">{{titel}}</h1><p class="aow-sub">{{intro}}</p><div class="aow-grid"><div class="aow-card"><div class="aow-card-header">Uw situatie</div><div class="aow-card-body"><label class="aow-radio selected" id="card-samen"><input type="radio" name="aow-situatie" value="samen" checked><span><span class="aow-radio-label">Gehuwd / samenwonend</span><span class="aow-radio-sub">Bedrag per persoon per maand</span></span></label><label class="aow-radio" id="card-alleen"><input type="radio" name="aow-situatie" value="alleen"><span><span class="aow-radio-label">Woont alleen</span><span class="aow-radio-sub">Inclusief alleenstaandentoeslag</span></span></label></div></div><div class="aow-card"><div class="aow-card-header">Loonheffingskorting</div><div class="aow-card-body"><label class="aow-radio selected" id="card-met"><input type="radio" name="aow-lhk" value="met" checked><span><span class="aow-radio-label">Met korting</span><span class="aow-radio-sub">Korting toegepast bij SVB</span></span></label><label class="aow-radio" id="card-zonder"><input type="radio" name="aow-lhk" value="zonder"><span><span class="aow-radio-label">Zonder korting</span><span class="aow-radio-sub">Korting elders toegepast</span></span></label></div></div></div><button class="aow-btn-calc" id="btn-bereken" type="button"><svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#FFD744" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"/></svg> Bekijk mijn AOW-bedrag </button><div class="aow-result" id="aow-result"><div class="aow-result-header"><span class="aow-result-label">Netto AOW per maand</span><span id="res-netto" class="aow-result-amount">€ 0,00</span><span class="aow-result-period">{{periodeLabel}}</span></div><div class="aow-result-body"><div class="aow-row"><span class="aow-row-label">Brutobedrag AOW</span><span id="res-bruto" class="aow-row-value">–</span></div><div class="aow-row"><span class="aow-row-label red">Af: loonheffing</span><span id="res-lhf" class="aow-row-value red">–</span></div><div class="aow-row"><span id="res-zvw-label" class="aow-row-label red">Af: bijdrage Zvw</span><span id="res-zvw" class="aow-row-value red">–</span></div><div class="aow-totaal"><span class="aow-totaal-label">Nettobedrag AOW</span><span id="res-netto2" class="aow-totaal-value">–</span></div><div class="aow-vak"><div><span class="aow-vak-title">Vakantiegeld</span><span class="aow-vak-sub">Bruto per maand · betaald in mei</span></div><span id="res-vak" class="aow-vak-amount">–</span></div><p id="res-notitie" class="aow-notitie"></p></div></div><button class="aow-btn-hist" id="btn-hist" type="button"><svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><polyline points="6 9 12 15 18 9"/></svg><span id="btn-hist-text">Bekijk bedragen van vorige jaren</span></button><div class="aow-hist" id="aow-hist"><div class="aow-hist-header"><span class="aow-hist-title">Overzicht alle periodes</span><span id="hist-label" class="aow-hist-sub"></span></div><div style="overflow-x:auto"><table class="aow-table"><thead><tr><th style="text-align:left">Periode</th><th>Bruto</th><th>Netto met korting</th><th>Netto z. korting</th><th>Vak.geld</th></tr></thead><tbody id="hist-body"></tbody></table></div><p class="aow-bron"> Bron: <a href="https://www.svb.nl/nl/aow/bedragen-aow/oude-aow-bedragen" target="_blank" rel="noopener noreferrer">SVB — vorige AOW-bedragen</a> · Exacte SVB-publicaties </p></div></div>`;

  function esc(s) {
    return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
  }

  function injectStyles() {
    if (document.getElementById("aow-bedragen-styles")) return;
    if (!document.getElementById("aow-bedragen-font")) {
      var link = document.createElement("link");
      link.id = "aow-bedragen-font";
      link.rel = "stylesheet";
      link.href = "https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap";
      document.head.appendChild(link);
    }
    var style = document.createElement("style");
    style.id = "aow-bedragen-styles";
    style.textContent = CSS;
    document.head.appendChild(style);
  }

  function fmt(n) {
    return "\u20AC\u00A0" + n.toLocaleString("nl-NL", { minimumFractionDigits: 2, maximumFractionDigits: 2 });
  }

  function run(mount) {
    mount.innerHTML = MARKUP
      .replace("{{titel}}", esc(CONFIG.titel))
      .replace("{{intro}}", esc(CONFIG.intro))
      .replace("{{periodeLabel}}", esc(CONFIG.periodeLabel));

    var root = mount.querySelector("#svb-aow-wrapper");
    var q = function (sel) { return root.querySelector(sel); };
    var DATA = CONFIG.perioden;
    var huidig = DATA.filter(function (p) { return p.huidig; })[0] || DATA[0];
    var histOpen = false;

    function situatie() { return q('input[name="aow-situatie"]:checked').value; }
    function lhk() { return q('input[name="aow-lhk"]:checked').value; }

    function renderTabel(sit) {
      q("#hist-label").innerText = sit === "samen" ? "Gehuwd / samenwonend (per persoon)" : "Woont alleen";
      var tbody = q("#hist-body");
      tbody.innerHTML = "";
      DATA.forEach(function (row) {
        var r = row[sit];
        var tr = document.createElement("tr");
        if (row.huidig) tr.classList.add("huidig");
        tr.innerHTML =
          "<td>" + esc(row.periode) + (row.huidig ? ' <span class="aow-badge">huidig</span>' : "") + "</td>" +
          "<td>" + fmt(r.bruto) + "</td>" +
          "<td>" + fmt(r.nettoMet) + "</td>" +
          "<td>" + fmt(r.nettoZonder) + "</td>" +
          "<td>" + fmt(r.vak) + "</td>";
        tbody.appendChild(tr);
      });
    }

    function renderResult() {
      var sit = situatie();
      var metKorting = lhk() === "met";
      var d = huidig[sit];
      var netto = metKorting ? d.nettoMet : d.nettoZonder;
      q("#res-netto").innerText = fmt(netto);
      q("#res-netto2").innerText = fmt(netto);
      q("#res-bruto").innerText = fmt(d.bruto);
      q("#res-zvw").innerText = "- " + fmt(d.zvw);
      q("#res-zvw-label").innerText = "Af: bijdrage Zvw (" + d.zvwPerc.toFixed(2).replace(".", ",") + "%)";
      q("#res-lhf").innerText = metKorting ? "\u20AC\u00A0\u2014" : "- " + fmt(d.lhf);
      q("#res-vak").innerText = fmt(d.vak);
      q("#res-notitie").innerText = metKorting
        ? "De loonheffing is \u20AC 0,00 omdat de loonheffingskorting is gebruikt."
        : "Zonder loonheffingskorting \u2014 de korting wordt elders toegepast.";
      renderTabel(sit);
    }

    function updateRadioCards() {
      ["samen", "alleen", "met", "zonder"].forEach(function (id) {
        var el = q("#card-" + id);
        if (el) el.classList.remove("selected");
      });
      q("#card-" + situatie()).classList.add("selected");
      q("#card-" + lhk()).classList.add("selected");
    }

    q("#btn-bereken").addEventListener("click", function () {
      updateRadioCards();
      renderResult();
      q("#aow-result").style.display = "block";
      q("#btn-hist").style.display = "flex";
      if (histOpen) renderTabel(situatie());
    });

    q("#btn-hist").addEventListener("click", function () {
      histOpen = !histOpen;
      var icon = q("#btn-hist svg polyline");
      if (histOpen) {
        renderTabel(situatie());
        q("#aow-hist").style.display = "block";
        q("#btn-hist-text").innerText = "Verberg bedragen van vorige jaren";
        if (icon) icon.setAttribute("points", "18 15 12 9 6 15");
      } else {
        q("#aow-hist").style.display = "none";
        q("#btn-hist-text").innerText = "Bekijk bedragen van vorige jaren";
        if (icon) icon.setAttribute("points", "6 9 12 15 18 9");
      }
    });

    Array.prototype.forEach.call(root.querySelectorAll('input[type="radio"]'), function (r) {
      r.addEventListener("change", updateRadioCards);
    });

    updateRadioCards();
  }

  function init() {
    var mount = document.getElementById(CONFIG.mountId);
    if (!mount) return;
    injectStyles();
    run(mount);
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
