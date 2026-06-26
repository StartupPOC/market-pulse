const STORAGE_KEYS = {
  subscribers: "marketBriefSubscribers",
  brief: "marketBriefData",
  alertPreference: "marketBriefBrowserAlerts"
};

const UI_COPY = {
  brand: {
    plain: "MarketPulse",
    displayPrefix: "MARKET",
    displaySuffix: " PULSE",
    titleSuffix: "Morning Market Brief",
    homeLabel: "MarketPulse home",
    accountLabel: "Account"
  },
  nav: {
    label: "Main navigation",
    today: "Today",
    markets: "Markets",
    ideas: "Ideas",
    risk: "Risk",
    archive: "Archive"
  },
  labels: {
    dataCut: "Data cut:",
    marketMetrics: "Market metrics",
    nifty50: "Nifty 50",
    bankNifty: "Bank Nifty",
    giftNifty: "GIFT Nifty",
    openingBias: "Opening bias",
    entry: "Entry",
    stop: "Stop",
    targets: "Targets",
    conviction: "Conviction",
    sectorLegend: "Sector strength legend",
    sources: "Sources",
    emailAddress: "Email address",
    browserAlerts: "Enable browser alerts",
    emailDigest: "Email digest list",
    close: "Close",
    jsonInput: "Market brief JSON input",
    sectorIndexPrefix: "Nifty",
    rangePrefix: "Range:",
    scoreMax: "10",
    notificationBiasSuffix: "bias."
  },
  sections: {
    mattersTitle: "What matters this morning",
    mattersIntro: "Three developments with the highest potential market impact.",
    marketsTitle: "Markets at a glance",
    marketsIntro: "Global cues, commodities, currency and bond checks before the Indian open.",
    tradeTitle: "Today's trade plan",
    tradeIntro: "One high-conviction idea. Risk defined. Plan clear.",
    tradeKicker: "Trade of the day",
    deploymentTitle: "Capital deployment",
    sectorTitle: "Sector rotation",
    sectorIntro: "Strength bars make leadership and weakness visible at a glance.",
    verdictTitle: "Final verdict",
    verdictIntro: "The five decisions to carry into the session."
  },
  sectorLegend: {
    strongest: "Strongest",
    strong: "Strong",
    improving: "Improving",
    weak: "Weak"
  },
  marketGroups: {
    us: "US Markets",
    asia: "Asian Markets",
    assets: "Commodities & Currency"
  },
  subscribe: {
    primaryButton: "Subscribe",
    bandTitle: "Never miss the morning brief.",
    bandCopy: "One alert when the new daily edition is ready.",
    bandButton: "Get mobile alerts",
    dialogTitle: "Subscribe to update alerts",
    dialogCopy: "Free browser alerts on this device, plus an exportable subscriber list for email tools.",
    submit: "Subscribe",
    testAlert: "Send test alert",
    exportCsv: "Export CSV",
    emailPlaceholder: "you@example.com",
    emptyStatus: "No subscribers saved in this browser yet.",
    alertsEnabledSuffix: " Browser alerts enabled on this device.",
    savedSingular: "subscriber saved.",
    savedPlural: "subscribers saved.",
    notificationsUnsupported: "Browser notifications are not supported here.",
    notificationDenied: "Notification permission was not granted.",
    browserAlertsEnabled: "Browser alerts enabled for this device.",
    testNotificationTitle: "Morning Market Brief",
    testNotificationBody: "Test alert: your MarketPulse update notification path is working."
  },
  admin: {
    copyPrompt: "Copy data prompt",
    promptCopied: "Prompt copied",
    updateBrief: "Update brief",
    dialogTitle: "Update market brief data",
    dialogCopy: "Paste strict JSON generated from the data prompt, then publish locally.",
    loadSample: "Load sample JSON",
    publish: "Publish update",
    published: "Brief published locally.",
    publishErrorPrefix: "Could not publish:",
    updateNotificationTitle: "Market brief updated"
  },
  footer: {
    copy: "Independent market intelligence for educational use only.",
    copyright: "© 2026 Market Pulse Desk"
  },
  fallbacks: {
    latestAvailable: "Latest available",
    neutral: "Neutral",
    unavailable: "Unavailable",
    noVerifiedSetup: "No verified setup",
    noHighConvictionTrade: "No high-conviction trade is verified from the current dataset.",
    leadershipUnavailable: "Leadership unavailable",
    useFreshData: "Use fresh data before taking any trade.",
    liveQuoteNotVerified: "Live quote not verified",
    notApplicable: "N/A",
    bestFnoTrade: "Best F&O trade",
    biggestRisk: "Biggest risk",
    biggestRiskFallback: "Crude oil and institutional flow reversal",
    marketBias: "Market bias",
    strongestSector: "Strongest sector",
    bestSwingTrade: "Best swing trade",
    freshMoneyEntering: "Fresh money entering",
    momentumImproving: "Momentum improving",
    freshMoneyExiting: "Fresh money exiting",
    weakPerformance: "Weak performance"
  }
};

const DATA_PROMPT = `# MORNING MARKET BRIEF (V2)

Act like a professional trader, hedge fund manager, institutional analyst, and proprietary trading desk.
Use the latest market data available before market open. State the timestamp of the data being used.
If any data (GIFT Nifty, FII/DII, OI, IV, global markets, news, etc.) is unavailable or stale, explicitly state that instead of assuming.

Return the brief as strict JSON matching:
{
  "title": "Morning Market Brief",
  "summary": "One or two sentence session summary for the hero section.",
  "timestamp": "DD MMM YYYY, HH:mm IST",
  "mood": "Bullish | Neutral | Bearish | Neutral to bullish",
  "indices": {"nifty50": {"level": "...", "move": "...", "note": "..."}, "bankNifty": {"level": "...", "move": "...", "note": "..."}, "indiaVix": {"level": "...", "move": "...", "note": "..."}},
  "giftNifty": {"level": "...", "gap": "...", "range": "...", "classification": "...", "freshness": "..."},
  "globalConclusion": "...",
  "markets": {"us": [{"name": "...", "level": "...", "move": "...", "sentiment": "..."}], "asia": []},
  "assets": [{"name": "Crude Oil", "value": "...", "trend": "...", "impact": "...", "sentiment": "..."}],
  "news": [{"headline": "...", "impacted": "...", "impact": "Positive | Negative | Neutral"}],
  "levels": [{"index": "Nifty", "support1": "...", "support2": "...", "resistance1": "...", "resistance2": "...", "trend": "...", "reason": "..."}],
  "flows": [{"label": "FII Cash", "value": "...", "note": "...", "status": "fresh | stale | unavailable"}],
  "sectors": {"strongest": [], "improving": [], "weakening": [], "weakest": []},
  "watchlist": [{"stock": "...", "sector": "...", "entry": "...", "stop": "...", "target": "...", "score": 1, "reason": "..."}],
  "tradePlan": {"deployment": [{"label": "Swing", "value": "Defensive - 25%"}, {"label": "Options", "value": "Defensive - 10%"}, {"label": "Risk per trade", "value": "0.5%"}]},
  "verdict": [{"label": "Market bias", "value": "..."}, {"label": "Strongest sector", "value": "..."}],
  "sources": ["AP Global Markets", "Nifty close", "FII / DII reference"]
}`;

const sampleBrief = {
  title: "Morning Market Brief",
  summary:
    "Indian equities enter the session with mixed global cues, selective leadership and watchful institutional flows. Stay selective and protect capital.",
  timestamp: "23 Jun 2026, 08:45 IST",
  mood: "Neutral to bullish",
  indices: {
    nifty50: { level: "25,410", move: "+0.38% indicative", note: "" },
    bankNifty: { level: "56,800", move: "+0.22% indicative", note: "" }
  },
  giftNifty: {
    level: "25,410",
    gap: "+70 to +95 pts",
    range: "25,320-25,470",
    classification: "Bullish Open",
    freshness: "Pre-open indication; verify before cash open"
  },
  globalConclusion:
    "Neutral to bullish for Indian markets. US tech strength and steady Asia support risk appetite, while crude and bond yields need monitoring.",
  markets: {
    us: [
      { name: "Dow Jones", level: "45,120", move: "+0.34%", sentiment: "bullish" },
      { name: "Nasdaq", level: "20,560", move: "+0.72%", sentiment: "bullish" },
      { name: "S&P 500", level: "6,145", move: "+0.48%", sentiment: "bullish" }
    ],
    asia: [
      { name: "Nikkei", level: "39,820", move: "+0.42%", sentiment: "bullish" },
      { name: "Hang Seng", level: "24,090", move: "-0.18%", sentiment: "neutral" },
      { name: "Shanghai", level: "3,390", move: "+0.12%", sentiment: "neutral" },
      { name: "Kospi", level: "2,995", move: "+0.31%", sentiment: "bullish" }
    ]
  },
  assets: [
    { name: "Crude Oil", value: "Firm", trend: "Range-bound up", impact: "Negative if it sustains above resistance", sentiment: "neutral" },
    { name: "Gold", value: "Steady", trend: "Sideways", impact: "Neutral risk signal", sentiment: "neutral" },
    { name: "Silver", value: "Positive", trend: "Firm", impact: "Supports metals sentiment", sentiment: "bullish" },
    { name: "DXY", value: "Soft", trend: "Cooling", impact: "Positive for EM flows", sentiment: "bullish" },
    { name: "USD-INR", value: "Stable", trend: "Narrow", impact: "Neutral for equities", sentiment: "neutral" }
  ],
  news: [
    { headline: "Global risk appetite remains constructive after US technology-led gains", impacted: "IT, platform stocks, high beta", impact: "Positive" },
    { headline: "Crude oil remains a watch item for India import-sensitive sectors", impacted: "OMCs, paints, aviation, tyres", impact: "Negative" },
    { headline: "Current institutional derivative positioning data unavailable", impacted: "Index futures, stock futures, options", impact: "Neutral" }
  ],
  levels: [
    { index: "Nifty", support1: "25,240", support2: "25,080", resistance1: "25,500", resistance2: "25,650", trend: "Bullish", reason: "Holding above short-term moving averages with improving breadth in leadership sectors." },
    { index: "Bank Nifty", support1: "56,300", support2: "55,850", resistance1: "57,150", resistance2: "57,600", trend: "Neutral", reason: "Private banks need follow-through above resistance to confirm fresh momentum." }
  ],
  flows: [
    { label: "FII Cash", value: "Unavailable", note: "Latest verified cash-market figure not loaded in this static build.", status: "unavailable" },
    { label: "DII Cash", value: "Unavailable", note: "Latest verified cash-market figure not loaded in this static build.", status: "unavailable" },
    { label: "Index Futures", value: "Unavailable", note: "Current institutional derivative positioning data unavailable.", status: "unavailable" },
    { label: "Index Options", value: "Unavailable", note: "Use fresh OI and IV data before F&O execution.", status: "stale" }
  ],
  sectors: {
    strongest: ["IT", "Capital Goods", "Defence"],
    improving: ["Metals", "Auto", "Pharma"],
    weakening: ["FMCG", "Realty"],
    weakest: ["Oil Marketing", "Aviation"]
  },
  watchlist: [
    { stock: "TCS", sector: "IT", entry: "Above 4,115", stop: "3,985", target: "4,330", score: 8, reason: "Large-cap liquidity, sector leadership, relative strength support." },
    { stock: "L&T", sector: "Capital Goods", entry: "Above 3,720", stop: "3,585", target: "3,960", score: 8, reason: "Institutional favorite with strong trend structure and high delivery interest." },
    { stock: "Hindustan Aeronautics", sector: "Defence", entry: "On pullback near 5,180", stop: "4,980", target: "5,620", score: 7, reason: "Leadership sector, volume confirmation required after sharp moves." },
    { stock: "Tata Steel", sector: "Metals", entry: "Above 184", stop: "176", target: "198", score: 7, reason: "Improving sector rotation and liquid momentum setup." }
  ],
  tradePlan: {
    deployment: [
      { label: "Swing", value: "Defensive - 25%" },
      { label: "Options", value: "Defensive - 10%" },
      { label: "Risk per trade", value: "0.5%" }
    ]
  },
  verdict: [
    { label: "Market bias", value: "Neutral to bullish" },
    { label: "Strongest sector", value: "IT" },
    { label: "Best swing trade", value: "L&T" },
    { label: "Best F&O trade", value: "No verified setup" },
    { label: "Biggest risk", value: "Crude oil and institutional flow reversal" }
  ],
  sources: ["AP Global Markets", "Nifty close", "FII / DII reference"]
};

let currentBrief = readJson(STORAGE_KEYS.brief, sampleBrief);

function readJson(key, fallback) {
  try {
    return JSON.parse(localStorage.getItem(key)) || fallback;
  } catch {
    return fallback;
  }
}

function saveJson(key, value) {
  localStorage.setItem(key, JSON.stringify(value));
}

function setText(id, value) {
  const el = document.getElementById(id);
  if (el) el.textContent = value;
}

function setAttr(selector, name, value) {
  document.querySelectorAll(selector).forEach(el => el.setAttribute(name, value));
}

function setTextsBySelector(selector, value) {
  document.querySelectorAll(selector).forEach(el => {
    el.textContent = value;
  });
}

function escapeHtml(value = "") {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}

function renderStaticCopy() {
  document.title = `${UI_COPY.brand.plain} | ${UI_COPY.brand.titleSuffix}`;
  setAttr(".brand", "aria-label", UI_COPY.brand.homeLabel);
  setAttr(".main-nav", "aria-label", UI_COPY.nav.label);
  setAttr(".profile-button", "aria-label", UI_COPY.brand.accountLabel);
  setAttr(".metric-strip", "aria-label", UI_COPY.labels.marketMetrics);
  setAttr("#sectorLegend", "aria-label", UI_COPY.labels.sectorLegend);
  setAttr(".sources-row", "aria-label", UI_COPY.labels.sources);
  setAttr(".dialog-close", "aria-label", UI_COPY.labels.close);
  setAttr("#jsonInput", "aria-label", UI_COPY.labels.jsonInput);

  setTextsBySelector("[data-brand-word]", "");
  document.querySelectorAll("[data-brand-word]").forEach(el => {
    el.innerHTML = `${escapeHtml(UI_COPY.brand.displayPrefix)}<span>${escapeHtml(UI_COPY.brand.displaySuffix)}</span>`;
  });

  Object.entries(UI_COPY.nav).forEach(([key, value]) => setTextsBySelector(`[data-nav="${key}"]`, value));
  setText("subscribeTopButton", UI_COPY.subscribe.primaryButton);
  setText("dataCutLabel", UI_COPY.labels.dataCut);
  setText("metricNiftyLabel", UI_COPY.labels.nifty50);
  setText("metricBankLabel", UI_COPY.labels.bankNifty);
  setText("metricGiftLabel", UI_COPY.labels.giftNifty);
  setText("metricBiasLabel", UI_COPY.labels.openingBias);

  setText("mattersTitle", UI_COPY.sections.mattersTitle);
  setText("mattersIntro", UI_COPY.sections.mattersIntro);
  setText("marketsTitle", UI_COPY.sections.marketsTitle);
  setText("marketsIntro", UI_COPY.sections.marketsIntro);
  setText("tradeTitle", UI_COPY.sections.tradeTitle);
  setText("tradeIntro", UI_COPY.sections.tradeIntro);
  setText("tradeKicker", UI_COPY.sections.tradeKicker);
  setText("tradeEntryLabel", UI_COPY.labels.entry);
  setText("tradeStopLabel", UI_COPY.labels.stop);
  setText("tradeTargetLabel", UI_COPY.labels.targets);
  setText("tradeScoreLabel", UI_COPY.labels.conviction);
  setText("deploymentTitle", UI_COPY.sections.deploymentTitle);
  setText("sectorTitle", UI_COPY.sections.sectorTitle);
  setText("sectorIntro", UI_COPY.sections.sectorIntro);
  setText("verdictTitle", UI_COPY.sections.verdictTitle);
  setText("verdictIntro", UI_COPY.sections.verdictIntro);

  document.querySelector(".legend.strongest").textContent = UI_COPY.sectorLegend.strongest;
  document.querySelector(".legend.strong").textContent = UI_COPY.sectorLegend.strong;
  document.querySelector(".legend.improving").textContent = UI_COPY.sectorLegend.improving;
  document.querySelector(".legend.weak").textContent = UI_COPY.sectorLegend.weak;

  setText("subscribeBandTitle", UI_COPY.subscribe.bandTitle);
  setText("subscribeBandCopy", UI_COPY.subscribe.bandCopy);
  setText("subscribeBandButton", UI_COPY.subscribe.bandButton);
  setText("sourcesLabel", UI_COPY.labels.sources);
  setText("copyPromptButton", UI_COPY.admin.copyPrompt);
  setText("openAdminButton", UI_COPY.admin.updateBrief);
  setText("footerCopy", UI_COPY.footer.copy);
  setText("footerCopyright", UI_COPY.footer.copyright);

  setText("subscribeDialogTitle", UI_COPY.subscribe.dialogTitle);
  setText("subscribeDialogCopy", UI_COPY.subscribe.dialogCopy);
  setText("emailLabel", UI_COPY.labels.emailAddress);
  document.getElementById("emailInput").placeholder = UI_COPY.subscribe.emailPlaceholder;
  setText("browserAlertsLabel", UI_COPY.labels.browserAlerts);
  setText("emailDigestLabel", UI_COPY.labels.emailDigest);
  setText("subscribeSubmitButton", UI_COPY.subscribe.submit);
  setText("sendTestButton", UI_COPY.subscribe.testAlert);
  setText("exportCsvButton", UI_COPY.subscribe.exportCsv);

  setText("adminDialogTitle", UI_COPY.admin.dialogTitle);
  setText("adminDialogCopy", UI_COPY.admin.dialogCopy);
  setText("loadSampleButton", UI_COPY.admin.loadSample);
  setText("publishButton", UI_COPY.admin.publish);
}

function ordinal(index) {
  return String(index + 1).padStart(2, "0");
}

function impactClass(value = "Neutral") {
  return String(value).toLowerCase() === "negative" ? "negative" : "positive";
}

function renderBrief(brief) {
  const copy = UI_COPY.fallbacks;
  const date = brief.timestamp || copy.latestAvailable;
  const mood = brief.mood || copy.neutral;
  const secondLevel = brief.levels?.[1];
  const topTrade = brief.watchlist?.[1] || brief.watchlist?.[0] || {};
  const strongestSector = brief.sectors?.strongest?.[0] || copy.leadershipUnavailable;
  const indices = brief.indices || {};

  setText("pageTitle", brief.title || UI_COPY.brand.titleSuffix);
  setText("dateLine", date.split(",")[0].toUpperCase());
  setText("dataTimestamp", date);
  setText("heroMood", mood.toUpperCase());
  setText("moodReason", brief.globalConclusion || copy.useFreshData);
  setText("heroSummary", brief.summary || brief.heroSummary || brief.globalConclusion || copy.useFreshData);
  setText("metricNifty", indices.nifty50?.level || brief.nifty50?.level || copy.unavailable);
  setText("metricNiftyNote", indices.nifty50?.move || indices.nifty50?.note || brief.nifty50?.move || "");
  setText("metricBank", indices.bankNifty?.level || brief.bankNifty?.level || secondLevel?.resistance1 || copy.unavailable);
  setText("metricBankNote", indices.bankNifty?.move || indices.bankNifty?.note || brief.bankNifty?.move || "");
  setText("metricGift", brief.giftNifty?.level || copy.unavailable);
  setText("metricGiftNote", brief.giftNifty?.freshness || copy.liveQuoteNotVerified);
  setText("metricBias", brief.giftNifty?.classification || mood);
  setText("metricBiasNote", brief.giftNifty?.range ? `${UI_COPY.labels.rangePrefix} ${brief.giftNifty.range}` : "");

  document.getElementById("mattersList").innerHTML = (brief.news || [])
    .slice(0, 3)
    .map(
      (item, index) => `<article class="matter-row">
        <span class="number">${ordinal(index)}</span>
        <div>
          <h3>${escapeHtml(item.headline)}</h3>
          <p>${escapeHtml(item.impacted)}</p>
        </div>
        <strong class="impact ${impactClass(item.impact)}">${escapeHtml(item.impact)}</strong>
      </article>`
    )
    .join("");

  const groups = [
    [UI_COPY.marketGroups.us, brief.markets?.us || []],
    [UI_COPY.marketGroups.asia, brief.markets?.asia || []],
    [UI_COPY.marketGroups.assets, brief.assets || []]
  ];
  document.getElementById("marketGrid").innerHTML = groups
    .map(
      ([title, rows]) => `<article class="market-group">
        <h3>${escapeHtml(title)}</h3>
        ${rows
          .map(row => {
            const value = row.level || row.value || copy.unavailable;
            const move = row.move || row.trend || row.impact || "";
            const cls = row.sentiment === "bearish" ? "negative" : row.sentiment === "bullish" ? "positive" : "";
            return `<div class="market-row">
              <strong>${escapeHtml(row.name)}</strong>
              <span class="${cls}">${escapeHtml(value)}${move ? ` · ${escapeHtml(move)}` : ""}</span>
            </div>`;
          })
          .join("")}
      </article>`
    )
    .join("");

  setText("tradeName", topTrade.stock || brief.tradePlan?.stock || copy.noVerifiedSetup);
  setText("tradeReason", topTrade.reason || brief.tradePlan?.reason || copy.noHighConvictionTrade);
  setText("tradeEntry", topTrade.entry || brief.tradePlan?.entry || copy.unavailable);
  setText("tradeStop", topTrade.stop || brief.tradePlan?.stop || copy.unavailable);
  setText("tradeTarget", topTrade.target || brief.tradePlan?.target || copy.unavailable);
  setText("tradeScore", topTrade.score ? `${topTrade.score} / ${UI_COPY.labels.scoreMax}` : brief.tradePlan?.score || copy.notApplicable);

  const deployment = brief.tradePlan?.deployment || sampleBrief.tradePlan.deployment;
  document.getElementById("deploymentList").innerHTML = deployment
    .map(item => `<div><dt>${escapeHtml(item.label)}</dt><dd>${escapeHtml(item.value)}</dd></div>`)
    .join("");

  const sectorRows = buildSectorRows(brief);
  document.getElementById("sectorRows").innerHTML = sectorRows
    .map(
      item => `<article class="sector-bar-row ${item.category}" data-sentiment="${item.sentiment}">
        <div class="sector-bar-head">
          <strong>${escapeHtml(item.label)}</strong>
          <span class="${item.sentiment === "bullish" ? "positive" : "negative"}">${escapeHtml(item.move)}</span>
        </div>
        <div class="sector-bar-track"><i style="width: ${Math.max(item.strength, 8)}%"></i></div>
        <div class="sector-bar-foot">
          <span>${escapeHtml(item.category)}</span>
          <small>${escapeHtml(item.comment)}</small>
        </div>
      </article>`
    )
    .join("");

  const finalRows =
    brief.verdict || [
      { label: copy.marketBias, value: mood },
      { label: copy.strongestSector, value: strongestSector },
      { label: copy.bestSwingTrade, value: topTrade.stock || copy.noVerifiedSetup },
      { label: copy.bestFnoTrade, value: copy.noVerifiedSetup },
      { label: copy.biggestRisk, value: copy.biggestRiskFallback }
    ];
  document.getElementById("verdictList").innerHTML = finalRows
    .map(
      (item, index) => `<article class="verdict-row">
        <span class="number">${ordinal(index)}</span>
        <span>${escapeHtml(item.label)}</span>
        <strong>${escapeHtml(item.value)}</strong>
      </article>`
    )
    .join("");

  const sources = brief.sources || sampleBrief.sources;
  setText("sourceOne", sources[0] || "");
  setText("sourceTwo", sources[1] || "");
  setText("sourceThree", sources[2] || "");
}

function buildSectorRows(brief) {
  const prefix = UI_COPY.labels.sectorIndexPrefix;
  const fallback = UI_COPY.fallbacks;
  return [
    ...(brief.sectors?.strongest || []).map((sector, index) => ({
      label: `${prefix} ${sector}`,
      category: index === 0 ? "strongest" : "strong",
      strength: 92 - index * 7,
      move: `+${(1.45 - index * 0.18).toFixed(2)}%`,
      comment: fallback.freshMoneyEntering,
      sentiment: "bullish"
    })),
    ...(brief.sectors?.improving || []).map((sector, index) => ({
      label: `${prefix} ${sector}`,
      category: "improving",
      strength: 66 - index * 6,
      move: `+${(0.82 - index * 0.14).toFixed(2)}%`,
      comment: fallback.momentumImproving,
      sentiment: "bullish"
    })),
    ...(brief.sectors?.weakening || []).map((sector, index) => ({
      label: `${prefix} ${sector}`,
      category: "weak",
      strength: 36 - index * 5,
      move: `-${(0.45 + index * 0.16).toFixed(2)}%`,
      comment: fallback.freshMoneyExiting,
      sentiment: "bearish"
    })),
    ...(brief.sectors?.weakest || []).map((sector, index) => ({
      label: `${prefix} ${sector}`,
      category: "weak",
      strength: 24 - index * 6,
      move: `-${(0.78 + index * 0.22).toFixed(2)}%`,
      comment: fallback.weakPerformance,
      sentiment: "bearish"
    }))
  ];
}

function updateSubscriberStatus() {
  const subscribers = readJson(STORAGE_KEYS.subscribers, []);
  const enabled = localStorage.getItem(STORAGE_KEYS.alertPreference) === "true";
  const suffix = enabled ? UI_COPY.subscribe.alertsEnabledSuffix : "";
  setText(
    "subscribeStatus",
    subscribers.length === 0
      ? UI_COPY.subscribe.emptyStatus
      : `${subscribers.length} ${
          subscribers.length === 1 ? UI_COPY.subscribe.savedSingular : UI_COPY.subscribe.savedPlural
        }${suffix}`
  );
}

async function registerServiceWorker() {
  if (!("serviceWorker" in navigator)) return null;
  try {
    return await navigator.serviceWorker.register("./sw.js");
  } catch {
    return null;
  }
}

async function requestBrowserAlerts() {
  if (!("Notification" in window)) return UI_COPY.subscribe.notificationsUnsupported;
  const permission = Notification.permission === "default" ? await Notification.requestPermission() : Notification.permission;
  if (permission !== "granted") return UI_COPY.subscribe.notificationDenied;
  localStorage.setItem(STORAGE_KEYS.alertPreference, "true");
  await registerServiceWorker();
  return UI_COPY.subscribe.browserAlertsEnabled;
}

async function showNotification(title, body) {
  if (!("Notification" in window) || Notification.permission !== "granted") return;
  const registration = await navigator.serviceWorker?.ready;
  if (registration?.showNotification) {
    registration.showNotification(title, { body, icon: "./favicon.svg", tag: "market-brief-update" });
  } else {
    new Notification(title, { body });
  }
}

function downloadCsv() {
  const subscribers = readJson(STORAGE_KEYS.subscribers, []);
  const rows = ["email,browser_alerts,email_digest,created_at"].concat(
    subscribers.map(item => [item.email, item.browserAlerts, item.emailDigest, item.createdAt].join(","))
  );
  const blob = new Blob([rows.join("\n")], { type: "text/csv" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = "market-brief-subscribers.csv";
  link.click();
  URL.revokeObjectURL(url);
}

function openSubscribeDialog() {
  document.getElementById("subscribeDialog").showModal();
}

function wireEvents() {
  ["subscribeTopButton", "subscribeBandButton"].forEach(id => {
    document.getElementById(id)?.addEventListener("click", openSubscribeDialog);
  });

  document.getElementById("browserAlerts")?.addEventListener("change", async event => {
    if (event.target.checked) {
      setText("subscribeStatus", await requestBrowserAlerts());
    } else {
      localStorage.setItem(STORAGE_KEYS.alertPreference, "false");
      updateSubscriberStatus();
    }
  });

  document.getElementById("subscribeForm")?.addEventListener("submit", async event => {
    event.preventDefault();
    const email = String(new FormData(event.currentTarget).get("email")).trim().toLowerCase();
    const subscribers = readJson(STORAGE_KEYS.subscribers, []).filter(item => item.email !== email);
    const browserAlerts = document.getElementById("browserAlerts").checked;
    if (browserAlerts) await requestBrowserAlerts();
    subscribers.push({
      email,
      browserAlerts,
      emailDigest: document.getElementById("emailDigest").checked,
      createdAt: new Date().toISOString()
    });
    saveJson(STORAGE_KEYS.subscribers, subscribers);
    event.currentTarget.reset();
    document.getElementById("emailDigest").checked = true;
    document.getElementById("browserAlerts").checked = localStorage.getItem(STORAGE_KEYS.alertPreference) === "true";
    updateSubscriberStatus();
  });

  document.getElementById("sendTestButton")?.addEventListener("click", () => {
    showNotification(UI_COPY.subscribe.testNotificationTitle, UI_COPY.subscribe.testNotificationBody);
  });

  document.getElementById("exportCsvButton")?.addEventListener("click", downloadCsv);

  document.getElementById("copyPromptButton")?.addEventListener("click", async event => {
    await navigator.clipboard.writeText(DATA_PROMPT);
    event.currentTarget.textContent = UI_COPY.admin.promptCopied;
    setTimeout(() => (event.currentTarget.textContent = UI_COPY.admin.copyPrompt), 1800);
  });

  const adminDialog = document.getElementById("adminDialog");
  document.getElementById("openAdminButton")?.addEventListener("click", () => adminDialog.showModal());
  document.getElementById("loadSampleButton")?.addEventListener("click", () => {
    document.getElementById("jsonInput").value = JSON.stringify(sampleBrief, null, 2);
  });
  document.getElementById("publishButton")?.addEventListener("click", async () => {
    const status = document.getElementById("adminStatus");
    try {
      const nextBrief = JSON.parse(document.getElementById("jsonInput").value);
      currentBrief = nextBrief;
      saveJson(STORAGE_KEYS.brief, nextBrief);
      renderBrief(nextBrief);
      status.textContent = UI_COPY.admin.published;
      await showNotification(
        UI_COPY.admin.updateNotificationTitle,
        `${nextBrief.mood || UI_COPY.fallbacks.neutral} ${UI_COPY.labels.notificationBiasSuffix} ${UI_COPY.labels.giftNifty}: ${
          nextBrief.giftNifty?.level || UI_COPY.fallbacks.unavailable
        }.`
      );
    } catch (error) {
      status.textContent = `${UI_COPY.admin.publishErrorPrefix} ${error.message}`;
    }
  });
}

registerServiceWorker();
renderStaticCopy();
renderBrief(currentBrief);
wireEvents();
const browserAlerts = document.getElementById("browserAlerts");
if (browserAlerts) browserAlerts.checked = localStorage.getItem(STORAGE_KEYS.alertPreference) === "true";
updateSubscriberStatus();
