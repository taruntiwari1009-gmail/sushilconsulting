/**
 * Sushil Consulting — Embedded Homepage E-commerce Intelligence Experience
 * Lazy-loads pre-aggregated JSON via IntersectionObserver, caches in memory,
 * supports progressive segmented views (Overview / Sales / Customers / Operations),
 * and dynamically recalculates KPIs, visualisations, and filtered insights together.
 */

(function () {
  "use strict";

  const root = document.querySelector("[data-ecom-dashboard]");
  if (!root) return;

  const jsonUrl = root.dataset.jsonUrl;
  const loadingBox = root.querySelector("[data-state-loading]");
  const errorBox = root.querySelector("[data-state-error]");
  const errorMsg = root.querySelector("[data-error-msg]");
  const retryBtn = root.querySelector("[data-retry-btn]");
  const emptyBox = root.querySelector("[data-state-empty]");
  const emptyResetBtn = root.querySelector("[data-empty-reset]");
  const readyWrap = root.querySelector("[data-dash-ready]");

  const startSel = root.querySelector("[data-f-start]");
  const endSel = root.querySelector("[data-f-end]");
  const mktSel = root.querySelector("[data-f-market]");
  const catSel = root.querySelector("[data-f-category]");
  const modeSel = root.querySelector("[data-f-mode]");
  const resetBtn = root.querySelector("[data-f-reset]");
  const summaryEl = root.querySelector("[data-f-summary]");
  const grainNoteEl = root.querySelector("[data-grain-note]");
  const kpiHost = root.querySelector("[data-kpi-cards]");

  const viewTabs = root.querySelectorAll("[data-dash-tab]");
  const tabPanels = root.querySelectorAll("[data-tab-panel]");

  const tsMetricBtns = root.querySelectorAll("[data-ts-metric]");
  const tsTitleEl = root.querySelector("[data-ts-title]");
  const tsTipEl = root.querySelector("[data-ts-tooltip]");
  const trendHost = root.querySelector("[data-chart-trend]");
  const catChartHost = root.querySelector("[data-chart-categories]");
  const mktChartHost = root.querySelector("[data-chart-markets]");
  const countryHost = root.querySelector("[data-country-bars]");
  const modeHost = root.querySelector("[data-chart-modes]");
  const delayHost = root.querySelector("[data-chart-delays]");
  const catSearchInput = root.querySelector("[data-cat-search]");
  const catTableBody = root.querySelector("[data-cat-table-body]");
  const insightHost = root.querySelector("[data-insight-cards]");
  const insightScopeEl = root.querySelector("[data-insight-scope]");
  const kpiDefsHost = root.querySelector("[data-kpi-defs]");
  const attrTextEl = root.querySelector("[data-attr-text]");
  const limitsHost = root.querySelector("[data-limitations-list]");

  const fmtMoney = (n) => "$" + Math.round(n).toLocaleString("en-US");
  const fmtMoney2 = (n) =>
    "$" + n.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 });
  const fmtInt = (n) => Math.round(n).toLocaleString("en-US");
  const fmtPct = (n) => `${n.toFixed(1)}%`;

  function esc(str) {
    return String(str)
      .replaceAll("&", "&amp;")
      .replaceAll("<", "&lt;")
      .replaceAll(">", "&gt;")
      .replaceAll('"', "&quot;");
  }

  let cachedDataset = null;
  let fetchPromise = null;
  let hasTriggeredLoad = false;

  let state = {
    startIdx: 0,
    endIdx: 0,
    market: "all",
    category: "all",
    mode: "all",
    activeTab: "overview",
    tsMetric: "net",
    catSearch: ""
  };

  function setViewState(view) {
    loadingBox.hidden = view !== "loading";
    errorBox.hidden = view !== "error";
    emptyBox.hidden = view !== "empty";
    readyWrap.hidden = view !== "ready";
  }

  function populateSelectors(data) {
    const { months, markets, categories, modes } = data.dims;
    state.startIdx = 0;
    state.endIdx = months.length - 1;

    startSel.replaceChildren(...months.map((m, i) => new Option(m, String(i))));
    endSel.replaceChildren(...months.map((m, i) => new Option(m, String(i))));
    startSel.value = "0";
    endSel.value = String(months.length - 1);

    const fillSelect = (el, allLabel, items) => {
      const opts = [new Option(allLabel, "all")];
      items.forEach((item, i) => opts.push(new Option(item, String(i))));
      el.replaceChildren(...opts);
    };

    fillSelect(mktSel, `All Markets (${markets.length})`, markets);
    fillSelect(catSel, `All Categories (${categories.length})`, categories);
    fillSelect(modeSel, `All Modes (${modes.length})`, modes);

    [startSel, endSel, mktSel, catSel, modeSel, resetBtn].forEach((el) => {
      el.disabled = false;
    });

    const procBadge = document.querySelector("[data-meta-processed]");
    if (procBadge && data.meta?.lastProcessedUtc) {
      procBadge.textContent = `Updated: ${data.meta.lastProcessedUtc}`;
    }
  }

  function aggregateFiltered() {
    const { months, markets, categories, modes } = cachedDataset.dims;
    const minM = Math.min(state.startIdx, state.endIdx);
    const maxM = Math.max(state.startIdx, state.endIdx);
    const fMkt = state.market === "all" ? null : Number(state.market);
    const fCat = state.category === "all" ? null : Number(state.category);
    const fMode = state.mode === "all" ? null : Number(state.mode);

    const initBucket = () => ({
      totOrd: 0, actOrd: 0, canOrd: 0, lateOrd: 0, onOrd: 0, advOrd: 0,
      realSum: 0, schedSum: 0, dLt0: 0, d0: 0, d1: 0, d2p: 0,
      net: 0, gross: 0, profit: 0, items: 0
    });

    const addTuple = (acc, r, offset) => {
      acc.totOrd += r[offset];
      acc.actOrd += r[offset + 1];
      acc.canOrd += r[offset + 2];
      acc.lateOrd += r[offset + 3];
      acc.onOrd += r[offset + 4];
      acc.advOrd += r[offset + 5];
      acc.realSum += r[offset + 6];
      acc.schedSum += r[offset + 7];
      acc.dLt0 += r[offset + 8];
      acc.d0 += r[offset + 9];
      acc.d1 += r[offset + 10];
      acc.d2p += r[offset + 11];
      acc.net += r[offset + 12];
      acc.gross += r[offset + 13];
      acc.profit += r[offset + 14];
      acc.items += r[offset + 15];
    };

    const totals = initBucket();
    const byMonth = months.map(() => initBucket());
    const byMarket = markets.map(() => initBucket());
    const byMode = modes.map(() => initBucket());
    const byCategory = categories.map(() => initBucket());

    for (const r of cachedDataset.catCube) {
      const m = r[0], mk = r[1], c = r[2], md = r[3];
      if (m < minM || m > maxM) continue;
      if (fMkt !== null && mk !== fMkt) continue;
      if (fMode !== null && md !== fMode) continue;
      addTuple(byCategory[c], r, 4);
      if (fCat !== null && c === fCat) {
        addTuple(totals, r, 4);
        addTuple(byMonth[m], r, 4);
        addTuple(byMarket[mk], r, 4);
        addTuple(byMode[md], r, 4);
      }
    }

    if (fCat === null) {
      for (const r of cachedDataset.orderCube) {
        const m = r[0], mk = r[1], md = r[2];
        if (m < minM || m > maxM) continue;
        if (fMkt !== null && mk !== fMkt) continue;
        if (fMode !== null && md !== fMode) continue;
        addTuple(totals, r, 3);
        addTuple(byMonth[m], r, 3);
        addTuple(byMarket[mk], r, 3);
        addTuple(byMode[md], r, 3);
      }
    }

    const activeMonths = months
      .map((label, idx) => ({ label, idx, ...byMonth[idx] }))
      .filter((_, idx) => idx >= minM && idx <= maxM);

    return { totals, activeMonths, byMarket, byMode, byCategory, minM, maxM, fMkt, fCat, fMode };
  }

  function renderKpis(agg) {
    const t = agg.totals;
    const aov = t.actOrd > 0 ? t.net / t.actOrd : 0;
    const avgReal = t.actOrd > 0 ? t.realSum / t.actOrd : 0;
    const avgSched = t.actOrd > 0 ? t.schedSum / t.actOrd : 0;
    const onTimeRate = t.actOrd > 0 ? (100 * (t.onOrd + t.advOrd)) / t.actOrd : 0;
    const lateRate = t.actOrd > 0 ? (100 * t.lateOrd) / t.actOrd : 0;

    const cards = [
      {
        label: agg.fCat === null ? "Total Orders" : "Category Orders",
        value: fmtInt(t.totOrd),
        sub: `${fmtInt(t.actOrd)} active · ${fmtInt(t.canOrd)} canceled`
      },
      {
        label: "Realised Net Sales",
        value: fmtMoney(t.net),
        sub: `Gross: ${fmtMoney(t.gross)}`
      },
      {
        label: "Average Order Value",
        value: fmtMoney2(aov),
        sub: "Net sales / active orders"
      },
      {
        label: "Avg Actual Delivery",
        value: `${avgReal.toFixed(2)} days`,
        sub: `Scheduled SLA: ${avgSched.toFixed(2)}d`
      },
      {
        label: "On-Time / Early Rate",
        value: fmtPct(onTimeRate),
        sub: `${fmtPct(lateRate)} late dispatch`
      }
    ];

    kpiHost.innerHTML = cards
      .map(
        (c) => `
      <div class="dash-kpi-card">
        <small>${esc(c.label)}</small>
        <strong>${esc(c.value)}</strong>
        <span>${esc(c.sub)}</span>
      </div>`
      )
      .join("");
  }

  function renderTrendChart(agg) {
    const metric = state.tsMetric;
    const titles = {
      net: "Monthly Realised Sales (USD)",
      orders: "Monthly Order Volume",
      aov: "Monthly Average Order Value (USD)"
    };
    if (tsTitleEl) tsTitleEl.textContent = titles[metric];

    const series = agg.activeMonths.map((m) => {
      let val = 0;
      if (metric === "net") val = m.net;
      else if (metric === "orders") val = m.totOrd;
      else val = m.actOrd > 0 ? m.net / m.actOrd : 0;
      return { label: m.label, val };
    });

    const formatPt = (v) =>
      metric === "orders" ? `${fmtInt(v)} orders` : metric === "aov" ? fmtMoney2(v) : fmtMoney(v);

    const w = 540, h = 210, padL = 56, padR = 16, padT = 18, padB = 34;
    const plotW = w - padL - padR;
    const plotH = h - padT - padB;
    const maxV = Math.max(...series.map((s) => s.val), 1);
    const stepX = series.length > 1 ? plotW / (series.length - 1) : 0;

    const pts = series.map((s, i) => ({
      x: series.length === 1 ? padL + plotW / 2 : padL + i * stepX,
      y: padT + plotH - (s.val / (maxV || 1)) * plotH,
      ...s
    }));

    const lineD = pts.map((p, i) => `${i === 0 ? "M" : "L"}${p.x.toFixed(1)} ${p.y.toFixed(1)}`).join(" ");
    const areaD = pts.length > 1 ? `${lineD} L${pts[pts.length - 1].x.toFixed(1)} ${padT + plotH} L${pts[0].x.toFixed(1)} ${padT + plotH} Z` : "";

    const ticksY = [0, 0.5, 1]
      .map((r) => {
        const y = padT + plotH - r * plotH;
        const v = maxV * r;
        const lbl = metric === "orders" ? fmtInt(v) : v >= 1000 ? `$${Math.round(v / 1000)}k` : fmtMoney(v);
        return `<line x1="${padL}" y1="${y.toFixed(1)}" x2="${w - padR}" y2="${y.toFixed(1)}" stroke="rgba(41,41,54,0.09)" stroke-dasharray="4 4"/>
                <text x="${padL - 8}" y="${(y + 3).toFixed(1)}" text-anchor="end" fill="#777786" font-family="JetBrains Mono, monospace" font-size="9">${esc(lbl)}</text>`;
      })
      .join("");

    const labelStep = Math.max(1, Math.ceil(pts.length / 6));
    const xLbls = pts
      .filter((_, i) => i % labelStep === 0 || i === pts.length - 1)
      .map((p) => `<text x="${p.x.toFixed(1)}" y="${h - 10}" text-anchor="middle" fill="#777786" font-family="JetBrains Mono, monospace" font-size="9">${esc(p.label)}</text>`)
      .join("");

    trendHost.innerHTML = `
      <svg viewBox="0 0 ${w} ${h}" role="img" aria-label="${esc(titles[metric])} across ${pts.length} months">
        ${ticksY}
        ${areaD ? `<path d="${areaD}" fill="rgba(90,70,168,0.14)"/>` : ""}
        ${pts.length > 1 ? `<path d="${lineD}" fill="none" stroke="#5a46a8" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/>` : ""}
        <g>
          ${pts
            .map(
              (p, i) => `
          <circle cx="${p.x.toFixed(1)}" cy="${p.y.toFixed(1)}" r="${i === pts.length - 1 ? 5 : 3.4}" fill="${i === pts.length - 1 ? "#5a46a8" : "#ffffff"}" stroke="#5a46a8" stroke-width="1.8" tabindex="0" class="studio-point-btn" data-pt-idx="${i}" aria-label="${esc(p.label)}: ${esc(formatPt(p.val))}"/>`
            )
            .join("")}
        </g>
        ${xLbls}
      </svg>`;

    const updateTip = (idx) => {
      const p = pts[idx];
      if (p && tsTipEl) tsTipEl.textContent = `${p.label} · ${formatPt(p.val)}`;
      trendHost.querySelectorAll("[data-pt-idx]").forEach((c) => {
        const match = Number(c.dataset.ptIdx) === idx;
        c.setAttribute("r", match ? "5.5" : "3.4");
        c.setAttribute("fill", match ? "#5a46a8" : "#ffffff");
      });
    };

    if (pts.length) updateTip(pts.length - 1);
    trendHost.querySelectorAll("[data-pt-idx]").forEach((c) => {
      const idx = Number(c.dataset.ptIdx);
      c.addEventListener("mouseenter", () => updateTip(idx));
      c.addEventListener("focus", () => updateTip(idx));
      c.addEventListener("click", () => updateTip(idx));
    });
  }

  function renderHorizontalBarChart(host, rows, options) {
    const { valueKey, maxVal, activeIdx, onSelect, fmtValue, subFn, barColor } = options;
    if (!rows.length || maxVal <= 0) {
      host.innerHTML = `<p style="font-size:13px;color:var(--muted-grey);margin:8px 0;">No records in current filter slice.</p>`;
      return;
    }

    const w = 520, rowH = 34, h = rows.length * rowH + 8, labelW = 148, valW = 114, trackW = w - labelW - valW;

    host.innerHTML = `
      <svg viewBox="0 0 ${w} ${h}" role="img" aria-label="${esc(options.ariaLabel || "Bar comparison")}">
        ${rows
          .map((r, i) => {
            const y = i * rowH + 4;
            const bw = Math.max(4, (r[valueKey] / maxVal) * trackW);
            const isSel = activeIdx !== null && activeIdx === r.idx;
            const label = r.name.length > 21 ? `${r.name.slice(0, 19)}…` : r.name;
            return `
            <g class="dash-bar-btn ${isSel ? "is-selected" : ""}" tabindex="0" role="button" aria-pressed="${String(isSel)}" data-bar-idx="${r.idx}" aria-label="${esc(r.name)}: ${esc(fmtValue(r[valueKey]))}">
              <text x="2" y="${y + 18}" fill="#292936" font-family="Plus Jakarta Sans, sans-serif" font-size="11.5" font-weight="${isSel ? "700" : "600"}">${esc(label)}</text>
              <rect x="${labelW}" y="${y + 6}" width="${trackW}" height="16" rx="5" fill="#f3f1fa"/>
              <rect class="bar-fill" x="${labelW}" y="${y + 6}" width="${bw.toFixed(1)}" height="16" rx="5" fill="${isSel ? "#292936" : barColor}"/>
              <text x="${labelW + trackW + 8}" y="${y + 18}" fill="#4e4e5e" font-family="JetBrains Mono, monospace" font-size="10.5">${esc(fmtValue(r[valueKey]))}${subFn ? ` (${esc(subFn(r))})` : ""}</text>
            </g>`;
          })
          .join("")}
      </svg>`;

    if (onSelect) {
      host.querySelectorAll("[data-bar-idx]").forEach((g) => {
        const idx = Number(g.dataset.barIdx);
        g.addEventListener("click", () => onSelect(idx));
        g.addEventListener("keydown", (e) => {
          if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            onSelect(idx);
          }
        });
      });
    }
  }

  function renderCategoryAndMarketCharts(agg) {
    const { categories, markets } = cachedDataset.dims;
    const totalCatSales = agg.byCategory.reduce((s, c) => s + c.net, 0) || 1;
    const topCats = agg.byCategory
      .map((c, idx) => ({ idx, name: categories[idx], ...c }))
      .filter((c) => c.totOrd > 0)
      .sort((a, b) => b.net - a.net)
      .slice(0, 8);

    renderHorizontalBarChart(catChartHost, topCats, {
      valueKey: "net",
      maxVal: Math.max(...topCats.map((c) => c.net), 1),
      activeIdx: agg.fCat,
      fmtValue: fmtMoney,
      subFn: (r) => `${((100 * r.net) / totalCatSales).toFixed(1)}%`,
      barColor: "#5a46a8",
      ariaLabel: "Top product categories by realised sales",
      onSelect: (idx) => {
        state.category = state.category === String(idx) ? "all" : String(idx);
        catSel.value = state.category;
        renderAll();
      }
    });

    const mktRows = agg.byMarket
      .map((m, idx) => ({ idx, name: markets[idx], ...m }))
      .filter((m) => m.totOrd > 0)
      .sort((a, b) => b.net - a.net);

    renderHorizontalBarChart(mktChartHost, mktRows, {
      valueKey: "net",
      maxVal: Math.max(...mktRows.map((m) => m.net), 1),
      activeIdx: agg.fMkt,
      fmtValue: fmtMoney,
      subFn: (r) => `${fmtInt(r.totOrd)} ord`,
      barColor: "#2f6599",
      ariaLabel: "Global markets by realised sales",
      onSelect: (idx) => {
        state.market = state.market === String(idx) ? "all" : String(idx);
        mktSel.value = state.market;
        renderAll();
      }
    });
  }

  function renderCountryList(agg) {
    const selectedMarketName = agg.fMkt !== null ? cachedDataset.dims.markets[agg.fMkt] : null;
    const rows = cachedDataset.topCountries
      .filter((c) => !selectedMarketName || c.market === selectedMarketName)
      .slice(0, 7);
    const maxSales = Math.max(...rows.map((r) => r.netSales), 1);

    countryHost.innerHTML = rows
      .map(
        (r) => `
      <div class="dash-country-row">
        <div class="dash-country-row-head">
          <strong>${esc(r.country)} <span style="font-weight:400;color:var(--muted-grey);">(${esc(r.market)})</span></strong>
          <span>${fmtMoney(r.netSales)} · ${fmtInt(r.orders)} ord · ${r.lateRate}% late</span>
        </div>
        <div class="breakdown-track"><div class="breakdown-fill" style="width:${Math.max(4, (100 * r.netSales) / maxSales).toFixed(1)}%;background:#216e54;"></div></div>
      </div>`
      )
      .join("");
  }

  function renderOperationalCharts(agg) {
    const { modes } = cachedDataset.dims;
    const modeRows = agg.byMode
      .map((m, idx) => ({
        idx,
        name: modes[idx],
        orders: m.actOrd,
        avgReal: m.actOrd > 0 ? m.realSum / m.actOrd : 0,
        avgSched: m.actOrd > 0 ? m.schedSum / m.actOrd : 0,
        latePct: m.actOrd > 0 ? (100 * m.lateOrd) / m.actOrd : 0
      }))
      .filter((m) => m.orders > 0);

    const w = 520, rowH = 54, h = modeRows.length * rowH + 30, labelW = 122, trackW = 240, maxDays = 5.5;

    modeHost.innerHTML = `
      <svg viewBox="0 0 ${w} ${h}" role="img" aria-label="Actual versus scheduled shipping days across shipping modes">
        <g font-family="JetBrains Mono, monospace" font-size="10" fill="#4e4e5e">
          <rect x="${labelW}" y="4" width="12" height="8" rx="2" fill="#2f6599"/><text x="${labelW + 17}" y="12">Scheduled SLA (days)</text>
          <rect x="${labelW + 160}" y="4" width="12" height="8" rx="2" fill="#8c3f61"/><text x="${labelW + 177}" y="12">Actual Transit (days)</text>
        </g>
        ${modeRows
          .map((m, i) => {
            const y = 28 + i * rowH;
            const sw = Math.min(trackW, (m.avgSched / maxDays) * trackW);
            const rw = Math.min(trackW, (m.avgReal / maxDays) * trackW);
            const isSel = agg.fMode === m.idx;
            return `
            <g class="dash-bar-btn ${isSel ? "is-selected" : ""}" tabindex="0" role="button" aria-pressed="${String(isSel)}" data-mode-idx="${m.idx}">
              <text x="2" y="${y + 18}" fill="#292936" font-family="Plus Jakarta Sans, sans-serif" font-size="12" font-weight="600">${esc(m.name)}</text>
              <text x="2" y="${y + 33}" fill="#777786" font-family="JetBrains Mono, monospace" font-size="9.5">${m.latePct.toFixed(1)}% late</text>
              <rect class="bar-fill" x="${labelW}" y="${y + 6}" width="${sw.toFixed(1)}" height="11" rx="3" fill="#2f6599"/>
              <text x="${labelW + sw + 6}" y="${y + 15}" fill="#2f6599" font-family="JetBrains Mono, monospace" font-size="10">${m.avgSched.toFixed(2)}d</text>
              <rect class="bar-fill" x="${labelW}" y="${y + 21}" width="${rw.toFixed(1)}" height="11" rx="3" fill="#8c3f61"/>
              <text x="${labelW + rw + 6}" y="${y + 30}" fill="#8c3f61" font-family="JetBrains Mono, monospace" font-size="10">${m.avgReal.toFixed(2)}d</text>
            </g>`;
          })
          .join("")}
      </svg>`;

    modeHost.querySelectorAll("[data-mode-idx]").forEach((g) => {
      const idx = Number(g.dataset.modeIdx);
      g.addEventListener("click", () => {
        state.mode = state.mode === String(idx) ? "all" : String(idx);
        modeSel.value = state.mode;
        renderAll();
      });
    });

    const t = agg.totals;
    const buckets = [
      { name: "Early (< 0d)", count: t.dLt0, color: "#216e54" },
      { name: "On Schedule (0d)", count: t.d0, color: "#2f6599" },
      { name: "+1 Day Late", count: t.d1, color: "#5a46a8" },
      { name: "2+ Days Late", count: t.d2p, color: "#8c3f61" },
      { name: "Canceled / Fraud", count: t.canOrd, color: "#777786" }
    ];
    const maxB = Math.max(...buckets.map((b) => b.count), 1);
    const totalAll = Math.max(1, t.totOrd);

    const bwW = 520, bwRow = 38, bwH = buckets.length * bwRow + 8, lw = 148, vw = 112, tw = bwW - lw - vw;
    delayHost.innerHTML = `
      <svg viewBox="0 0 ${bwW} ${bwH}" role="img" aria-label="Histogram of shipping delay variance in days">
        ${buckets
          .map((b, i) => {
            const y = i * bwRow + 6;
            const len = Math.max(3, (b.count / maxB) * tw);
            const pct = ((100 * b.count) / totalAll).toFixed(1);
            return `
            <text x="2" y="${y + 17}" fill="#292936" font-family="Plus Jakarta Sans, sans-serif" font-size="11.5" font-weight="600">${esc(b.name)}</text>
            <rect x="${lw}" y="${y + 5}" width="${tw}" height="16" rx="5" fill="#f3f1fa"/>
            <rect x="${lw}" y="${y + 5}" width="${len.toFixed(1)}" height="16" rx="5" fill="${b.color}"/>
            <text x="${lw + tw + 8}" y="${y + 17}" fill="#4e4e5e" font-family="JetBrains Mono, monospace" font-size="10.5">${fmtInt(b.count)} (${pct}%)</text>`;
          })
          .join("")}
      </svg>`;
  }

  function renderCategoryTable(agg) {
    const q = state.catSearch.trim().toLowerCase();
    const { categories } = cachedDataset.dims;
    const rows = agg.byCategory
      .map((c, idx) => ({ idx, name: categories[idx], ...c }))
      .filter((c) => c.totOrd > 0 && (!q || c.name.toLowerCase().includes(q)))
      .sort((a, b) => b.net - a.net)
      .slice(0, 15);

    if (!rows.length) {
      catTableBody.innerHTML = `<tr><td colspan="7" style="text-align:center;color:var(--muted-grey);">No categories match "${esc(state.catSearch)}" in this slice.</td></tr>`;
      return;
    }

    catTableBody.innerHTML = rows
      .map((r) => {
        const latePct = r.actOrd > 0 ? (100 * r.lateOrd) / r.actOrd : 0;
        const isActive = state.category === String(r.idx);
        return `
        <tr>
          <td><strong>${esc(r.name)}</strong></td>
          <td>${fmtInt(r.totOrd)}</td>
          <td>${fmtInt(r.items)}</td>
          <td>${fmtMoney(r.net)}</td>
          <td>${fmtMoney(r.profit)}</td>
          <td>${latePct.toFixed(1)}%</td>
          <td>
            <button type="button" class="dash-table-filter-btn" aria-pressed="${String(isActive)}" data-tbl-cat="${r.idx}">
              ${isActive ? "Active" : "Focus"}
            </button>
          </td>
        </tr>`;
      })
      .join("");

    catTableBody.querySelectorAll("[data-tbl-cat]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const idx = btn.dataset.tblCat;
        state.category = state.category === idx ? "all" : idx;
        catSel.value = state.category;
        renderAll();
      });
    });
  }

  /**
   * Computes crisp evidence-based observations directly from the ACTIVE filtered population.
   */
  function renderFilteredInsights(agg) {
    const { months, markets, categories, modes } = cachedDataset.dims;
    const t = agg.totals;
    const periodLabel = `${months[agg.minM]} – ${months[agg.maxM]}`;

    const latePct = t.actOrd > 0 ? (100 * t.lateOrd) / t.actOrd : 0;
    const avgReal = t.actOrd > 0 ? t.realSum / t.actOrd : 0;
    const avgSched = t.actOrd > 0 ? t.schedSum / t.actOrd : 0;

    // Worst SLA shipping mode in active slice
    const activeModes = agg.byMode
      .map((m, idx) => ({
        name: modes[idx],
        actOrd: m.actOrd,
        latePct: m.actOrd > 0 ? (100 * m.lateOrd) / m.actOrd : 0
      }))
      .filter((m) => m.actOrd > 0)
      .sort((a, b) => b.latePct - a.latePct);
    const worstMode = activeModes[0];

    // Top category in active slice
    const totalCatSales = agg.byCategory.reduce((s, c) => s + c.net, 0) || 1;
    const sortedCats = agg.byCategory
      .map((c, idx) => ({ name: categories[idx], ...c }))
      .filter((c) => c.totOrd > 0)
      .sort((a, b) => b.net - a.net);
    const topCat = sortedCats[0];
    const topCatShare = topCat ? (100 * topCat.net) / totalCatSales : 0;

    // Peak month in active slice
    const peakM = [...agg.activeMonths].sort((a, b) => b.net - a.net)[0];

    // Leading market in active slice
    const sortedMkts = agg.byMarket
      .map((m, idx) => ({ name: markets[idx], ...m }))
      .filter((m) => m.totOrd > 0)
      .sort((a, b) => b.net - a.net);
    const topMkt = sortedMkts[0];
    const topMktShare = topMkt && t.net > 0 ? (100 * topMkt.net) / t.net : 0;

    const dynamicInsights = [
      {
        period: `${periodLabel} · ${fmtInt(t.actOrd)} active orders`,
        title: worstMode
          ? `${worstMode.name} records highest late rate in this slice`
          : "Fulfilment SLA variance",
        metric: `${latePct.toFixed(1)}% late overall · Avg ${avgReal.toFixed(2)}d vs ${avgSched.toFixed(2)}d SLA`,
        finding: worstMode
          ? `${worstMode.name} hits ${worstMode.latePct.toFixed(1)}% late across ${fmtInt(worstMode.actOrd)} active orders in the selected window.`
          : "Insufficient active dispatches in this slice to compare modes.",
        relevance: "Separates carrier/tier scheduling promise gaps from aggregate warehouse transit."
      },
      {
        period: `${periodLabel} · ${agg.fCat === null ? `${sortedCats.length} categories` : categories[agg.fCat]}`,
        title: agg.fCat === null && topCat ? `${topCat.name} leads filtered category revenue` : "Filtered category performance",
        metric: topCat ? `${fmtMoney(topCat.net)} (${topCatShare.toFixed(1)}% of slice)` : "—",
        finding:
          agg.fCat === null && topCat
            ? `${topCat.name} generates ${fmtMoney(topCat.net)} across ${fmtInt(topCat.totOrd)} category orders in this window.`
            : `${categories[agg.fCat]} accounts for ${fmtMoney(t.net)} net sales across ${fmtInt(t.totOrd)} orders containing it.`,
        relevance: "Helps inventory and commercial teams concentrate margin monitoring on core drivers."
      },
      {
        period: `${periodLabel} · Monthly trend`,
        title: peakM ? `Peak monthly volume falls in ${peakM.label}` : "Monthly sales trajectory",
        metric: peakM ? `${fmtMoney(peakM.net)} across ${fmtInt(peakM.totOrd)} orders` : "—",
        finding: peakM
          ? `Highest realised sales in the filtered period occurred in ${peakM.label} (${fmtInt(peakM.totOrd)} total orders).`
          : "No monthly records available.",
        relevance: "Supports seasonal inventory staging and staffing plans before demand peaks."
      },
      {
        period: `${periodLabel} · Geographic slice`,
        title: topMkt ? `${topMkt.name} represents ${topMktShare.toFixed(1)}% of active net sales` : "Market share breakdown",
        metric: topMkt ? `${fmtInt(topMkt.totOrd)} orders · ${fmtMoney(topMkt.net)}` : "—",
        finding:
          agg.fMkt === null && topMkt
            ? `${topMkt.name} is the largest contributor in this slice out of ${sortedMkts.length} active global markets.`
            : `Filtered to market ${markets[agg.fMkt]} with ${fmtInt(t.totOrd)} orders (${fmtPct(t.actOrd > 0 ? (100 * (t.onOrd + t.advOrd)) / t.actOrd : 0)} on-time/early).`,
        relevance: "Reveals regional scale and fulfilment variance without conflating store coordinates with buyer addresses."
      }
    ];

    if (insightScopeEl) {
      insightScopeEl.textContent = `${periodLabel} · n = ${fmtInt(t.totOrd)} orders`;
    }

    insightHost.innerHTML = dynamicInsights
      .map(
        (ins) => `
      <article class="dash-insight-card">
        <span class="mono-index" style="color:var(--muted-grey);">${esc(ins.period)}</span>
        <h3>${esc(ins.title)}</h3>
        <span class="dash-insight-metric">${esc(ins.metric)}</span>
        <p>${esc(ins.finding)}</p>
        <div class="dash-insight-rel"><strong>Why it matters:</strong> ${esc(ins.relevance)}</div>
      </article>`
      )
      .join("");
  }

  function renderStaticGovernance() {
    kpiDefsHost.innerHTML = cachedDataset.meta.kpiDefinitions
      .map((k) => `<div><dt>${esc(k.name)}</dt><dd>${esc(k.formula)}</dd></div>`)
      .join("");
    if (attrTextEl) attrTextEl.textContent = cachedDataset.meta.attribution;
    limitsHost.innerHTML = cachedDataset.meta.limitations.map((l) => `<li>${esc(l)}</li>`).join("");
  }

  function renderAll() {
    const agg = aggregateFiltered();
    const { months, markets, categories, modes } = cachedDataset.dims;
    const parts = [
      `${months[agg.minM]} → ${months[agg.maxM]}`,
      agg.fCat === null ? "All Categories" : `Category: ${categories[agg.fCat]}`,
      agg.fMkt === null ? "All Markets" : `Market: ${markets[agg.fMkt]}`,
      agg.fMode === null ? "All Modes" : `Mode: ${modes[agg.fMode]}`
    ];
    summaryEl.textContent = `Active Slice: ${parts.join(" · ")} (${fmtInt(agg.totals.totOrd)} orders)`;

    if (grainNoteEl) {
      grainNoteEl.textContent =
        agg.fCat === null
          ? "Order-grain deduplicated · USD"
          : `Filtered to "${categories[agg.fCat]}" (orders containing category) · USD`;
    }

    if (agg.totals.totOrd === 0) {
      setViewState("empty");
      return;
    }

    setViewState("ready");
    renderKpis(agg);
    renderTrendChart(agg);
    renderCategoryAndMarketCharts(agg);
    renderCountryList(agg);
    renderOperationalCharts(agg);
    renderCategoryTable(agg);
    renderFilteredInsights(agg);
  }

  function switchDashTab(tabKey) {
    state.activeTab = tabKey;
    viewTabs.forEach((b) => b.setAttribute("aria-selected", String(b.dataset.dashTab === tabKey)));
    tabPanels.forEach((p) => {
      p.hidden = p.dataset.tabPanel !== tabKey;
    });
  }

  function resetAllFilters() {
    state.startIdx = 0;
    state.endIdx = cachedDataset.dims.months.length - 1;
    state.market = "all";
    state.category = "all";
    state.mode = "all";
    state.catSearch = "";
    startSel.value = "0";
    endSel.value = String(state.endIdx);
    mktSel.value = "all";
    catSel.value = "all";
    modeSel.value = "all";
    if (catSearchInput) catSearchInput.value = "";
    renderAll();
  }

  async function ensureDatasetLoaded() {
    if (cachedDataset) return;
    setViewState("loading");
    if (!fetchPromise) {
      fetchPromise = fetch(jsonUrl).then((resp) => {
        if (!resp.ok) throw new Error(`HTTP ${resp.status} loading dataset`);
        return resp.json();
      });
    }
    try {
      cachedDataset = await fetchPromise;
      populateSelectors(cachedDataset);
      renderStaticGovernance();
      renderAll();
    } catch (err) {
      fetchPromise = null;
      if (errorMsg) {
        errorMsg.textContent = err instanceof Error ? err.message : "Could not load analytical dataset.";
      }
      setViewState("error");
    }
  }

  function initLazyFetch() {
    const startNow = () => {
      if (hasTriggeredLoad) return;
      hasTriggeredLoad = true;
      ensureDatasetLoaded();
    };

    if (window.location.hash === "#explore-data" || !("IntersectionObserver" in window)) {
      startNow();
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          observer.disconnect();
          startNow();
        }
      },
      { rootMargin: "650px 0px" }
    );
    observer.observe(root);

    document.querySelectorAll('a[href="#explore-data"]').forEach((a) => {
      a.addEventListener("click", startNow);
    });
  }

  viewTabs.forEach((btn) => {
    btn.addEventListener("click", () => switchDashTab(btn.dataset.dashTab));
  });

  startSel?.addEventListener("change", () => {
    state.startIdx = Number(startSel.value);
    renderAll();
  });
  endSel?.addEventListener("change", () => {
    state.endIdx = Number(endSel.value);
    renderAll();
  });
  mktSel?.addEventListener("change", () => {
    state.market = mktSel.value;
    renderAll();
  });
  catSel?.addEventListener("change", () => {
    state.category = catSel.value;
    renderAll();
  });
  modeSel?.addEventListener("change", () => {
    state.mode = modeSel.value;
    renderAll();
  });
  catSearchInput?.addEventListener("input", () => {
    state.catSearch = catSearchInput.value;
    if (cachedDataset) renderCategoryTable(aggregateFiltered());
  });

  tsMetricBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      state.tsMetric = btn.dataset.tsMetric;
      tsMetricBtns.forEach((b) => b.setAttribute("aria-selected", String(b === btn)));
      if (cachedDataset) renderTrendChart(aggregateFiltered());
    });
  });

  resetBtn?.addEventListener("click", resetAllFilters);
  emptyResetBtn?.addEventListener("click", resetAllFilters);
  retryBtn?.addEventListener("click", () => {
    fetchPromise = null;
    ensureDatasetLoaded();
  });

  initLazyFetch();
})();
