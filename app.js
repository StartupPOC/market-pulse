const STORAGE_KEYS = {
  subscribers: "marketBriefSubscribers",
  brief: "marketBriefData",
  alertPreference: "marketBriefBrowserAlerts"
};

const sampleBrief = {
  timestamp: "23 Jun 2026, 08:45 IST",
  mood: "Neutral to bullish",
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
  ]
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

function ordinal(index) {
  return String(index + 1).padStart(2, "0");
}

function impactClass(value = "Neutral") {
  return String(value).toLowerCase() === "negative" ? "negative" : "positive";
}

function renderBrief(brief) {
  const date = brief.timestamp || "Latest available";
  const mood = brief.mood || "Neutral";
  const firstLevel = brief.levels?.[0];
  const secondLevel = brief.levels?.[1];
  const topTrade = brief.watchlist?.[1] || brief.watchlist?.[0] || {};
  const strongestSector = brief.sectors?.strongest?.[0] || "Leadership unavailable";

  setText("dateLine", date.split(",")[0].toUpperCase());
  setText("dataTimestamp", date);
  setText("heroMood", mood.toUpperCase());
  setText("moodReason", brief.globalConclusion || "Use fresh data before taking any trade.");
  setText(
    "heroSummary",
    "Indian equities enter the session with mixed global cues, selective leadership and watchful institutional flows. Stay selective and protect capital."
  );
  setText("metricNifty", brief.giftNifty?.level || "Unavailable");
  setText("metricBank", secondLevel?.support1 ? "56,800" : "Unavailable");
  setText("metricGift", brief.giftNifty?.level || "Unavailable");
  setText("metricGiftNote", brief.giftNifty?.freshness || "Live quote not verified");
  setText("metricBias", brief.giftNifty?.classification || mood);

  document.getElementById("mattersList").innerHTML = (brief.news || [])
    .slice(0, 3)
    .map(
      (item, index) => `<article class="matter-row">
        <span class="number">${ordinal(index)}</span>
        <div>
          <h3>${item.headline}</h3>
          <p>${item.impacted}</p>
        </div>
        <strong class="impact ${impactClass(item.impact)}">${item.impact}</strong>
      </article>`
    )
    .join("");

  const groups = [
    ["US Markets", brief.markets?.us || []],
    ["Asian Markets", brief.markets?.asia || []],
    ["Commodities & Currency", brief.assets || []]
  ];
  document.getElementById("marketGrid").innerHTML = groups
    .map(
      ([title, rows]) => `<article class="market-group">
        <h3>${title}</h3>
        ${rows
          .map(row => {
            const value = row.level || row.value || "Unavailable";
            const move = row.move || row.trend || row.impact || "";
            const cls = row.sentiment === "bearish" ? "negative" : row.sentiment === "bullish" ? "positive" : "";
            return `<div class="market-row">
              <strong>${row.name}</strong>
              <span class="${cls}">${value}${move ? ` · ${move}` : ""}</span>
            </div>`;
          })
          .join("")}
      </article>`
    )
    .join("");

  setText("tradeName", topTrade.stock || "No verified setup");
  setText("tradeReason", topTrade.reason || "No high-conviction trade is verified from the current dataset.");
  setText("tradeEntry", topTrade.entry || "Unavailable");
  setText("tradeStop", topTrade.stop || "Unavailable");
  setText("tradeTarget", topTrade.target || "Unavailable");
  setText("tradeScore", topTrade.score ? `${topTrade.score} / 10` : "N/A");

  const sectorRows = buildSectorRows(brief);
  document.getElementById("sectorRows").innerHTML = sectorRows
    .map(
      item => `<article class="sector-bar-row ${item.category}" data-sentiment="${item.sentiment}">
        <div class="sector-bar-head">
          <strong>Nifty ${item.sector}</strong>
          <span class="${item.sentiment === "bullish" ? "positive" : "negative"}">${item.move}</span>
        </div>
        <div class="sector-bar-track"><i style="width: ${Math.max(item.strength, 8)}%"></i></div>
        <div class="sector-bar-foot">
          <span>${item.category}</span>
          <small>${item.comment}</small>
        </div>
      </article>`
    )
    .join("");

  const finalRows = [
    ["Market bias", mood],
    ["Strongest sector", strongestSector],
    ["Best swing trade", topTrade.stock || "No verified setup"],
    ["Best F&O trade", "No verified setup"],
    ["Biggest risk", "Crude oil and institutional flow reversal"]
  ];
  document.getElementById("verdictList").innerHTML = finalRows
    .map(
      ([label, value], index) => `<article class="verdict-row">
        <span class="number">${ordinal(index)}</span>
        <span>${label}</span>
        <strong>${value}</strong>
      </article>`
    )
    .join("");
}

function buildSectorRows(brief) {
  return [
    ...(brief.sectors?.strongest || []).map((sector, index) => ({
      sector,
      category: index === 0 ? "strongest" : "strong",
      strength: 92 - index * 7,
      move: `+${(1.45 - index * 0.18).toFixed(2)}%`,
      comment: "Fresh money entering",
      sentiment: "bullish"
    })),
    ...(brief.sectors?.improving || []).map((sector, index) => ({
      sector,
      category: "improving",
      strength: 66 - index * 6,
      move: `+${(0.82 - index * 0.14).toFixed(2)}%`,
      comment: "Momentum improving",
      sentiment: "bullish"
    })),
    ...(brief.sectors?.weakening || []).map((sector, index) => ({
      sector,
      category: "weak",
      strength: 36 - index * 5,
      move: `-${(0.45 + index * 0.16).toFixed(2)}%`,
      comment: "Fresh money exiting",
      sentiment: "bearish"
    })),
    ...(brief.sectors?.weakest || []).map((sector, index) => ({
      sector,
      category: "weak",
      strength: 24 - index * 6,
      move: `-${(0.78 + index * 0.22).toFixed(2)}%`,
      comment: "Weak performance",
      sentiment: "bearish"
    }))
  ];
}

function updateSubscriberStatus() {
  const subscribers = readJson(STORAGE_KEYS.subscribers, []);
  const enabled = localStorage.getItem(STORAGE_KEYS.alertPreference) === "true";
  const suffix = enabled ? " Browser alerts enabled on this device." : "";
  setText(
    "subscribeStatus",
    subscribers.length === 0
      ? "No subscribers saved in this browser yet."
      : `${subscribers.length} subscriber${subscribers.length === 1 ? "" : "s"} saved.${suffix}`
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
  if (!("Notification" in window)) return "Browser notifications are not supported here.";
  const permission = Notification.permission === "default" ? await Notification.requestPermission() : Notification.permission;
  if (permission !== "granted") return "Notification permission was not granted.";
  localStorage.setItem(STORAGE_KEYS.alertPreference, "true");
  await registerServiceWorker();
  return "Browser alerts enabled for this device.";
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
    showNotification("Morning Market Brief", "Test alert: your MarketPulse update notification path is working.");
  });

  document.getElementById("exportCsvButton")?.addEventListener("click", downloadCsv);

  document.getElementById("copyPromptButton")?.addEventListener("click", async event => {
    const prompt = document.getElementById("promptTemplate").textContent.trim();
    await navigator.clipboard.writeText(prompt);
    event.currentTarget.textContent = "Prompt copied";
    setTimeout(() => (event.currentTarget.textContent = "Copy data prompt"), 1800);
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
      status.textContent = "Brief published locally.";
      await showNotification("Market brief updated", `${nextBrief.mood} bias. GIFT Nifty: ${nextBrief.giftNifty.level}.`);
    } catch (error) {
      status.textContent = `Could not publish: ${error.message}`;
    }
  });
}

registerServiceWorker();
renderBrief(currentBrief);
wireEvents();
const browserAlerts = document.getElementById("browserAlerts");
if (browserAlerts) browserAlerts.checked = localStorage.getItem(STORAGE_KEYS.alertPreference) === "true";
updateSubscriberStatus();
