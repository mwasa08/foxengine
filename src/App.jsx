import { useState, useEffect, useRef } from "react";
import "./App.css";

// ─── Translations ─────────────────────────────────────────────────────────────
const T = {
  english: {
    greeting: "Hi There!", welcomeTo: "welcome to ...",
    brandDesc: "A smart configuration and optimization system for Routers, WiFi and Fiber networks",
    chooseLanguage: "Choose Language", langSub: "Select your preferred language",
    chooseNetwork: "Choose Your Network", networkSub: "Select your network type",
    networkOptions: [
      { value: "fiber",     label: "Fiber Optic",       icon: "⚡" },
      { value: "wifi",      label: "WiFi",               icon: "📶" },
      { value: "router",    label: "Router",             icon: "🔌" },
      { value: "speedtest", label: "Test Network Speed", icon: "🚀" },
    ],
    goBtn: "Go", nextBtn: "Next", backBtn: "Back", continueBtn: "Continue",
    providerTitles: { fiber: "FIBER NETWORK", wifi: "WIFI NETWORK", router: "ROUTER NETWORK" },
    selectProvider: "Select your provider",
    tipsTitle: "Network Care Tips",
    tips: [
      "Restart your router weekly","Use a strong WiFi password",
      "Keep your router in an open, central location","Check connected devices regularly",
      "Update router firmware","Avoid bending or twisting fiber cables",
      "Use Ethernet for important tasks","Monitor your data usage",
      "Turn off router when away for long periods","Test internet speed occasionally",
    ],
    aboutUsBtn: "About Us", aboutTitle: "About Us",
    aboutP1: "Fox Engine is software designed particularly for network maintenance. The tool is user-friendly and built under a special ICT department.",
    aboutP2: "Created under Mwasa Inc. — a tech company focused on daily innovation solving real problems in Africa and beyond.",
    restartBtn: "↩ Restart", footerRights: "All Rights Reserved",
    // Bottom nav
    navHome: "Home", navTips: "Tips", navAbout: "About",
    // Speed test
    speedTitle: "Speed Test", speedSub: "Tap the ring to begin",
    tapStart: ["TAP","TO START"], retestBtn: "Retest",
    download: "Download", upload: "Upload", ping: "Ping",
    netInfoTitle: "Network Info", yourIP: "IP Address", isp: "ISP",
    country: "Country", connType: "Connection", effectiveType: "Quality",
    phaseLatency: "Measuring latency...", phaseDownload: "Testing download...",
    phaseUpload: "Testing upload...", phaseDone: "Test complete",
    // Diagnostics
    diagTitle: "Network Diagnostic", diagSub: "Scanning your connection...",
    diagDone: "Scan complete",
    diagChecks: { conn: "Connection Type", ip: "IP Address", isp: "ISP / Provider", speed: "Est. Speed", ping: "Latency", dns: "DNS Response" },
    scanning: "Scanning...", detected: "Detected",
    configBtn: "Configure Network →",
    // Detected connection labels
    connLabels: { wifi: "WiFi 📶", cellular: "Mobile Data 📱", ethernet: "Ethernet 🔌", unknown: "Unknown ❓" },
    // Config screen
    configTitle: "Network Configuration",
    configIntro: { fiber: "Your Fiber Connection", wifi: "Your WiFi Network", router: "Your Router" },
    openAdmin: "Router Admin Panel",
    adminNote: "This opens your router settings page in a new tab",
    altUrl: "Alternative URL",
    credUser: "Username", credPass: "Password",
    gatewayFound: "Router detected at",
    configSections: {
      wifi: [
        { icon: "🔑", title: "Change WiFi Password", steps: ["Open your browser and go to your router admin page (button below)","Login with admin credentials (usually printed on your router)","Find 'Wireless Settings' or 'WiFi Security'","Change 'WPA2 Password' or 'Pre-Shared Key'","Save and reconnect all devices with the new password"] },
        { icon: "📡", title: "Change WiFi Name (SSID)", steps: ["Open router admin page","Go to 'Wireless' → 'Basic Settings'","Change the 'SSID' or 'Network Name' field","Save settings — devices will need to reconnect"] },
        { icon: "📊", title: "Improve WiFi Signal", steps: ["Place router in a central, elevated location","Avoid walls, microwaves and thick furniture","Switch to 5GHz band for faster speeds (shorter range)","Change WiFi channel to 1, 6, or 11 to avoid interference"] },
      ],
      fiber: [
        { icon: "🔑", title: "Change WiFi Password (via ONT)", steps: ["Open your browser and go to your ONT/router admin page","Login — default credentials are often on the device label","Find 'WiFi' or 'Wireless LAN' settings","Update the 'Password' or 'Passphrase' field","Click Save and reconnect your devices"] },
        { icon: "💡", title: "Check Fiber ONT Light Status", steps: ["Power light: Solid green = normal","LOS light (Loss of Signal): If red/on, fiber cable may be disconnected","Internet light: Solid green = connected, flashing = activity","If LOS is red, check fiber cable connections and contact your ISP"] },
        { icon: "🔄", title: "Reset Fiber Connection", steps: ["Locate the reset button on your ONT/router device","Press and hold for 10–15 seconds","Wait 2–3 minutes for the device to restart","Reconnect using your ISP credentials if needed"] },
      ],
      router: [
        { icon: "🔑", title: "Change Router Admin Password", steps: ["Open router admin page (button below)","Login with current admin credentials","Go to 'Administration' or 'System' → 'Password'","Enter new admin password and confirm","Save — you will be asked to login again"] },
        { icon: "📶", title: "Change WiFi Password", steps: ["Open router admin page","Navigate to 'Wireless' → 'Security'","Find 'WPA2-PSK' or 'Pre-Shared Key'","Type your new password (min 8 characters)","Save and reconnect all devices"] },
        { icon: "🛡️", title: "Enable Firewall & Security", steps: ["Go to 'Security' or 'Firewall' in router settings","Enable SPI Firewall (Stateful Packet Inspection)","Disable WPS if not needed (security risk)","Enable 'Block anonymous internet requests'","Save all security settings"] },
        { icon: "🔄", title: "Update Router Firmware", steps: ["Go to 'Administration' → 'Firmware Upgrade'","Click 'Check for Updates' if online update is available","Or download firmware from your router manufacturer's website","Upload the firmware file and click 'Upgrade'","Do NOT turn off router during update"] },
      ],
    },
    stepLabel: "Step",
  },

  swahili: {
    greeting: "Habari!", welcomeTo: "karibu ...",
    brandDesc: "Mfumo mzuri wa usanidi na uboreshaji wa Routers, WiFi na mitandao ya Fiber",
    chooseLanguage: "Chagua Lugha", langSub: "Chagua lugha unayoipendelea",
    chooseNetwork: "Chagua Mtandao Wako", networkSub: "Chagua aina ya mtandao",
    networkOptions: [
      { value: "fiber",     label: "Fiber Optic",          icon: "⚡" },
      { value: "wifi",      label: "WiFi",                  icon: "📶" },
      { value: "router",    label: "Router",                icon: "🔌" },
      { value: "speedtest", label: "Pima Speed ya Mtandao", icon: "🚀" },
    ],
    goBtn: "Nenda", nextBtn: "Endelea", backBtn: "Rudi", continueBtn: "Endelea",
    providerTitles: { fiber: "MTANDAO WA FIBER", wifi: "MTANDAO WA WIFI", router: "MTANDAO WA ROUTER" },
    selectProvider: "Chagua mtoa huduma wako",
    tipsTitle: "Vidokezo vya Mtandao",
    tips: [
      "Anzisha upya router yako kila wiki","Tumia nywila kali ya WiFi",
      "Weka router mahali pa wazi na katikati","Angalia vifaa vilivyounganishwa mara kwa mara",
      "Sasisha programu ya router","Epuka kukunjua au kupinda kebo za fiber",
      "Tumia Ethernet kwa kazi muhimu","Fuatilia matumizi ya data yako",
      "Zima router unapokuwa mbali kwa muda mrefu","Pima kasi ya mtandao mara kwa mara",
    ],
    aboutUsBtn: "Kuhusu Sisi", aboutTitle: "Kuhusu Sisi",
    aboutP1: "Fox Engine ni programu iliyoundwa hasa kwa matengenezo ya mtandao. Zana hii ni rahisi kutumia na imejengwa chini ya idara maalum ya TEHAMA.",
    aboutP2: "Iliundwa chini ya Mwasa Inc. — kampuni ya teknolojia inayozingatia uvumbuzi wa kila siku kutatua matatizo ya watu Afrika na duniani kote.",
    restartBtn: "↩ Anza Upya", footerRights: "Haki Zote Zimehifadhiwa",
    // Bottom nav
    navHome: "Nyumbani", navTips: "Vidokezo", navAbout: "Kuhusu",
    speedTitle: "Pima Kasi", speedSub: "Gusa pete kuanza",
    tapStart: ["GUSA","KUANZA"], retestBtn: "Pima Tena",
    download: "Kupakua", upload: "Kupakia", ping: "Muda wa Kujibu",
    netInfoTitle: "Maelezo ya Mtandao", yourIP: "Anwani ya IP", isp: "Mtoa Huduma",
    country: "Nchi", connType: "Muunganisho", effectiveType: "Ubora",
    phaseLatency: "Inapima ucheleweshaji...", phaseDownload: "Inapima upakuaji...",
    phaseUpload: "Inapima upakajiwa...", phaseDone: "Kipimo kimekamilika",
    diagTitle: "Uchunguzi wa Mtandao", diagSub: "Inachunguza muunganisho wako...",
    diagDone: "Uchunguzi umekamilika",
    diagChecks: { conn: "Aina ya Muunganisho", ip: "Anwani ya IP", isp: "Mtoa Huduma", speed: "Kasi ya Est.", ping: "Ucheleweshaji", dns: "Mwitikio wa DNS" },
    scanning: "Inachunguza...", detected: "Imegunduliwa",
    configBtn: "Sanidi Mtandao →",
    connLabels: { wifi: "WiFi 📶", cellular: "Data ya Simu 📱", ethernet: "Ethernet 🔌", unknown: "Haijulikani ❓" },
    configTitle: "Usanidi wa Mtandao",
    configIntro: { fiber: "Muunganisho Wako wa Fiber", wifi: "Mtandao Wako wa WiFi", router: "Router Yako" },
    openAdmin: "Ukurasa wa Usimamizi wa Router",
    adminNote: "Hii inafungua mipangilio ya router yako kwenye kichupo kipya",
    altUrl: "URL Mbadala",
    credUser: "Jina la Mtumiaji", credPass: "Nywila",
    gatewayFound: "Router imepatikana katika",
    configSections: {
      wifi: [
        { icon: "🔑", title: "Badilisha Nywila ya WiFi", steps: ["Fungua kivinjari na nenda kwenye ukurasa wa usimamizi wa router (kitufe hapa chini)","Ingia kwa siri za msimamizi (kawaida zimeandikwa kwenye router)","Tafuta 'Mipangilio ya Wireless' au 'Usalama wa WiFi'","Badilisha 'Nywila ya WPA2' au 'Pre-Shared Key'","Hifadhi na unganisha upya vifaa vyote kwa nywila mpya"] },
        { icon: "📡", title: "Badilisha Jina la WiFi (SSID)", steps: ["Fungua ukurasa wa usimamizi wa router","Nenda 'Wireless' → 'Mipangilio ya Msingi'","Badilisha sehemu ya 'SSID' au 'Jina la Mtandao'","Hifadhi mipangilio — vifaa vitahitaji kuunganishwa upya"] },
        { icon: "📊", title: "Boresha Ishara ya WiFi", steps: ["Weka router mahali pa katikati na pa juu","Epuka kuta nene, microwave na samani nzito","Badilisha kwenye bendi ya 5GHz kwa kasi zaidi (umbali mfupi)","Badilisha kituo cha WiFi hadi 1, 6, au 11 ili kuepuka kuingiliwa"] },
      ],
      fiber: [
        { icon: "🔑", title: "Badilisha Nywila ya WiFi (kupitia ONT)", steps: ["Fungua kivinjari na nenda kwenye ukurasa wa usimamizi wa ONT/router","Ingia — siri za kawaida mara nyingi ziko kwenye lebo ya kifaa","Tafuta mipangilio ya 'WiFi' au 'LAN Isiyo na Waya'","Sasisha sehemu ya 'Nywila' au 'Passphrase'","Bonyeza Hifadhi na unganisha upya vifaa vyako"] },
        { icon: "💡", title: "Angalia Hali ya Taa za Fiber ONT", steps: ["Taa ya nguvu: Kijani thabiti = kawaida","Taa ya LOS (Kupoteza Ishara): Ikiwa nyekundu/imewaka, kebo ya fiber inaweza kuwa imekatika","Taa ya Mtandao: Kijani thabiti = imeunganishwa, inawaka = shughuli","Ikiwa LOS ni nyekundu, angalia miunganiko ya kebo ya fiber na wasiliana na ISP yako"] },
        { icon: "🔄", title: "Washa Upya Muunganisho wa Fiber", steps: ["Tafuta kitufe cha kuweka upya kwenye kifaa chako cha ONT/router","Bonyeza na ushikilie kwa sekunde 10–15","Subiri dakika 2–3 kifaa kianze upya","Unganisha upya kwa kutumia siri za ISP yako ikiwa inahitajika"] },
      ],
      router: [
        { icon: "🔑", title: "Badilisha Nywila ya Msimamizi wa Router", steps: ["Fungua ukurasa wa usimamizi wa router (kitufe hapa chini)","Ingia kwa siri za sasa za msimamizi","Nenda 'Usimamizi' au 'Mfumo' → 'Nywila'","Weka nywila mpya ya msimamizi na uthibitishe","Hifadhi — utaulizwa kuingia tena"] },
        { icon: "📶", title: "Badilisha Nywila ya WiFi", steps: ["Fungua ukurasa wa usimamizi wa router","Nenda 'Wireless' → 'Usalama'","Tafuta 'WPA2-PSK' au 'Pre-Shared Key'","Andika nywila yako mpya (angalau herufi 8)","Hifadhi na unganisha upya vifaa vyote"] },
        { icon: "🛡️", title: "Washa Firewall na Usalama", steps: ["Nenda 'Usalama' au 'Firewall' katika mipangilio ya router","Washa SPI Firewall (Ukaguzi wa Pakiti za Hali)","Zima WPS ikiwa haihitajiki (hatari ya usalama)","Washa 'Zuia maombi ya mtandao ya bila jina'","Hifadhi mipangilio yote ya usalama"] },
        { icon: "🔄", title: "Sasisha Programu ya Router", steps: ["Nenda 'Usimamizi' → 'Uboreshaji wa Firmware'","Bonyeza 'Angalia Masasisho' ikiwa uboreshaji wa mtandaoni unapatikana","Au pakua firmware kutoka tovuti ya mtengenezaji wa router yako","Pakia faili la firmware na ubonyeze 'Boresha'","USIZIME router wakati wa uboreshaji"] },
      ],
    },
    stepLabel: "Hatua",
  },
};

const PROVIDERS = [
  {
    label: "T-Fiber", cls: "yellow",
    adminUrl: "http://192.168.100.1",
    altUrl:   null,
    defaultUser: "admin", defaultPass: "admin",
    note: "T-Fiber ONT — open 192.168.100.1 in your browser",
  },
  {
    label: "Flashnet", cls: "orange",
    adminUrl: "http://192.168.1.1",
    altUrl:   "http://192.168.0.1",
    defaultUser: "admin", defaultPass: "admin",
    note: "Try 192.168.1.1 first, then 192.168.0.1 if it fails",
  },
  {
    label: "Blink", cls: "red",
    adminUrl: "http://192.168.1.1",
    altUrl:   "http://192.168.0.1",
    defaultUser: "admin", defaultPass: "admin",
    note: "Blink router — login with admin / admin",
  },
  {
    label: "Airtel", cls: "red-dark",
    adminUrl: "http://192.168.1.1",
    altUrl:   "http://airtel.home",
    defaultUser: "admin", defaultPass: "admin",
    note: "Airtel router — also try typing 'airtel.home' in your browser",
  },
  {
    label: "SimplyConnect", cls: "white",
    adminUrl: "http://192.168.1.1",
    altUrl:   "http://192.168.0.1",
    defaultUser: "admin", defaultPass: "admin",
    note: "SimplyConnect — check router label for exact IP",
  },
  {
    label: "Yas", cls: "yellow-green",
    adminUrl: "http://192.168.1.1",
    altUrl:   "http://192.168.8.1",
    defaultUser: "admin", defaultPass: "admin",
    note: "Yas Fiber — try 192.168.1.1 or 192.168.8.1",
  },
  {
    label: "GoFiber", cls: "blue",
    adminUrl: "http://192.168.100.1",
    altUrl:   "http://192.168.1.1",
    defaultUser: "admin", defaultPass: "admin",
    note: "GoFiber ONT — usually on 192.168.100.1",
  },
  {
    label: "WinFiber", cls: "yellow-mute",
    adminUrl: "http://192.168.1.1",
    altUrl:   "http://192.168.100.1",
    defaultUser: "admin", defaultPass: "admin",
    note: "WinFiber — check the label on your ONT device",
  },
  {
    label: "Vodacom", cls: "red-bright",
    adminUrl: "http://192.168.1.1",
    altUrl:   "http://192.168.0.1",
    defaultUser: "admin", defaultPass: "admin",
    note: "Vodacom — also works via http://vodafonemobile.wifi",
  },
  {
    label: "HaloFiber", cls: "orange-dark",
    adminUrl: "http://192.168.100.1",
    altUrl:   "http://192.168.1.1",
    defaultUser: "admin", defaultPass: "admin",
    note: "HaloFiber ONT — usually on 192.168.100.1",
  },
];

// Router gateway IPs to try (common ones)
const GATEWAY_CANDIDATES = [
  "192.168.1.1","192.168.0.1","192.168.8.1",
  "192.168.100.1","10.0.0.1","192.168.2.1",
];

// ─── Real network detection & diagnostics ─────────────────────────────────────
const CF_DOWN = "https://speed.cloudflare.com/__down?bytes=";
const CF_UP   = "https://speed.cloudflare.com/__up";
const IP_API  = "https://ip-api.com/json/?fields=status,country,isp,query,org";

async function measurePing() {
  const times = [];
  for (let i = 0; i < 4; i++) {
    const t0 = performance.now();
    try { await fetch(`${CF_DOWN}1&_=${Date.now()}${i}`, { cache: "no-store" }); } catch {}
    times.push(performance.now() - t0);
  }
  return Math.round(Math.min(...times));
}

async function measureDNS() {
  const t0 = performance.now();
  try { await fetch(`https://www.google.com/generate_204?_=${Date.now()}`, { cache: "no-store", mode: "no-cors" }); } catch {}
  return Math.round(performance.now() - t0);
}

async function measureDownload(onProgress) {
  const BYTES = 5_000_000;
  const start = performance.now();
  let received = 0;
  try {
    const res = await fetch(`${CF_DOWN}${BYTES}&_=${Date.now()}`, { cache: "no-store" });
    const reader = res.body.getReader();
    while (true) {
      const { done, value } = await reader.read();
      if (done) break;
      received += value.length;
      const elapsed = (performance.now() - start) / 1000;
      onProgress((received * 8) / (elapsed * 1_000_000));
    }
  } catch {}
  const elapsed = (performance.now() - start) / 1000;
  return (received * 8) / (elapsed * 1_000_000);
}

async function measureUpload(onProgress) {
  const BYTES = 2_000_000;
  const data  = new Uint8Array(BYTES);
  const start = performance.now();
  try { await fetch(CF_UP, { method: "POST", body: data, cache: "no-store" }); } catch {}
  const elapsed = (performance.now() - start) / 1000;
  const mbps = (BYTES * 8) / (elapsed * 1_000_000);
  onProgress(mbps);
  return mbps;
}

async function fetchIPInfo() {
  try {
    const res  = await fetch(IP_API, { cache: "no-store" });
    const json = await res.json();
    if (json.status === "success") return { ip: json.query, isp: json.isp, country: json.country, org: json.org };
  } catch {}
  return {};
}

function getBrowserConnInfo() {
  const conn = navigator.connection || navigator.mozConnection || navigator.webkitConnection;
  return {
    effectiveType: conn?.effectiveType ?? null,
    downlink:      conn?.downlink      ?? null,
    rtt:           conn?.rtt           ?? null,
    type:          conn?.type          ?? null,
  };
}

// Guess router gateway by trying fetch on common IPs
async function detectGateway() {
  for (const ip of GATEWAY_CANDIDATES) {
    try {
      const ctrl = new AbortController();
      const timer = setTimeout(() => ctrl.abort(), 800);
      await fetch(`http://${ip}`, { mode: "no-cors", signal: ctrl.signal });
      clearTimeout(timer);
      return ip;
    } catch {}
  }
  return null;
}

// ─── Screens ──────────────────────────────────────────────────────────────────
function IntroScreen({ t }) {
  return (
    <div className="screen-inner center">
      <h1 className="intro-heading fade-up">{t.greeting} <span className="wave">👋</span></h1>
      <p className="subtitle fade-up-delay">{t.welcomeTo}</p>
    </div>
  );
}

function BrandingScreen({ t }) {
  return (
    <div className="screen-inner center">
      <div className="logo-glow fade-up"><span className="fox-icon">🦊</span></div>
      <h1 className="brand-title fade-up">FOX ENGINE</h1>
      <p className="brand-desc fade-up-delay">{t.brandDesc}</p>
      <div className="loader-bar"><div className="loader-fill" /></div>
    </div>
  );
}

function LanguageScreen({ onNext }) {
  const [lang, setLang] = useState("swahili");
  return (
    <div className="screen-inner center">
      <h2 className="screen-heading">Choose Language</h2>
      <p className="screen-subheading">Chagua Lugha</p>
      <div className="radio-group">
        {[{ value: "swahili", flag: "🇹🇿", native: "Kiswahili" },
          { value: "english", flag: "🇬🇧", native: "English" }].map((l) => (
          <label key={l.value} className={`radio-card ${lang === l.value ? "active" : ""}`}>
            <input type="radio" name="lang" value={l.value} checked={lang === l.value} onChange={() => setLang(l.value)} />
            <span className="radio-dot" /><span className="lang-flag">{l.flag}</span>
            <span className="radio-label">{l.native}</span>
          </label>
        ))}
      </div>
      <button className="btn-primary" onClick={() => onNext(lang)}>
        {lang === "swahili" ? "Endelea →" : "Continue →"}
      </button>
    </div>
  );
}

function NetworkTypeScreen({ t, onSelect }) {
  const [type, setType] = useState("wifi");
  return (
    <div className="screen-inner center">
      <h2 className="screen-heading">{t.chooseNetwork}</h2>
      <p className="screen-subheading">{t.networkSub}</p>
      <div className="network-grid">
        {t.networkOptions.map((o) => (
          <button key={o.value} className={`network-card ${type === o.value ? "selected" : ""}`}
            onClick={() => setType(o.value)}>
            <span className="network-icon">{o.icon}</span>
            <span className="network-label">{o.label}</span>
          </button>
        ))}
      </div>
      <button className="btn-primary" onClick={() => onSelect(type)}>{t.goBtn} →</button>
    </div>
  );
}

function ProviderScreen({ t, title, networkType, onNext, onBack }) {
  const [selected, setSelected] = useState(null);
  return (
    <div className="screen-inner">
      <h2 className="screen-heading center-text">{title}</h2>
      <p className="screen-subheading center-text">{t.selectProvider}</p>
      <div className="provider-grid">
        {PROVIDERS.map((p) => (
          <button key={p.label}
            className={`provider-btn ${p.cls} ${selected?.label === p.label ? "chosen" : ""}`}
            onClick={() => setSelected(p)}>{p.label}
          </button>
        ))}
      </div>
      <div className="btn-row">
        <button className="btn-ghost" onClick={onBack}>← {t.backBtn}</button>
        <button className="btn-primary" onClick={() => onNext(selected)}>{t.nextBtn} →</button>
      </div>
    </div>
  );
}

// ─── Diagnostic Screen (per network type) ─────────────────────────────────────
function DiagnosticScreen({ t, networkType, provider, onNext, onBack }) {
  const [checks, setChecks]   = useState({});
  const [phase,  setPhase]    = useState("scanning"); // scanning | done
  const [gateway, setGateway] = useState(null);
  const abortRef = useRef(false);

  const connInfo = getBrowserConnInfo();
  const connType = connInfo.type ?? "unknown";
  const connLabel = t.connLabels[connType] ?? t.connLabels.unknown;

  useEffect(() => {
    abortRef.current = false;
    runDiag();
    return () => { abortRef.current = true; };
  }, []);

  const update = (key, val) => setChecks(prev => ({ ...prev, [key]: val }));

  const runDiag = async () => {
    // Step 1 — connection type (instant)
    update("conn", connLabel);

    // Step 2 — IP info
    const info = await fetchIPInfo();
    if (abortRef.current) return;
    update("ip",  info.ip  ?? "—");
    update("isp", info.isp ?? provider?.label ?? "—");

    // Step 3 — ping
    const pingMs = await measurePing();
    if (abortRef.current) return;
    update("ping", `${pingMs} ms`);

    // Step 4 — DNS
    const dnsMs = await measureDNS();
    if (abortRef.current) return;
    update("dns", `${dnsMs} ms`);

    // Step 5 — speed estimate (quick 2 MB download)
    let dlMbps = 0;
    await measureDownload((mbps) => { dlMbps = mbps; update("speed", `${mbps.toFixed(1)} Mbps ↓`); });
    if (abortRef.current) return;
    update("speed", `${dlMbps.toFixed(1)} Mbps ↓`);

    // Step 6 — find gateway
    if (networkType === "router" || networkType === "wifi" || networkType === "fiber") {
      const gw = await detectGateway();
      if (!abortRef.current) setGateway(gw);
    }

    if (!abortRef.current) setPhase("done");
  };

  // unique checks per network type
  const checkKeys = {
    wifi:   ["conn","ip","isp","speed","ping","dns"],
    fiber:  ["conn","ip","isp","speed","ping","dns"],
    router: ["conn","ip","isp","speed","ping","dns"],
  }[networkType] ?? ["conn","ip","isp","speed","ping","dns"];

  const qualityColor = (key, val) => {
    if (!val || val === "—" || val === t.scanning) return "#777";
    if (key === "ping") { const ms = parseInt(val); return ms < 50 ? "#4CAF50" : ms < 150 ? "#FF9800" : "#F44336"; }
    if (key === "dns")  { const ms = parseInt(val); return ms < 100 ? "#4CAF50" : ms < 300 ? "#FF9800" : "#F44336"; }
    if (key === "speed"){ const mb = parseFloat(val); return mb > 20 ? "#4CAF50" : mb > 5 ? "#FF9800" : "#F44336"; }
    return "#4CAF50";
  };

  return (
    <div className="screen-inner">
      <h2 className="screen-heading center-text">{t.diagTitle}</h2>
      <p className="screen-subheading center-text">
        {phase === "scanning" ? t.diagSub : t.diagDone}
      </p>

      {/* Network type badge */}
      <div className="diag-type-badge">
        <span className="diag-type-icon">
          {networkType === "fiber" ? "⚡" : networkType === "wifi" ? "📶" : "🔌"}
        </span>
        <span>{networkType.toUpperCase()}</span>
        {provider && <span className="diag-provider">· {provider.label}</span>}
      </div>

      {/* Check rows */}
      <div className="diag-list">
        {checkKeys.map((key) => {
          const val = checks[key];
          const done = val !== undefined;
          return (
            <div key={key} className={`diag-row ${done ? "done" : "pending"}`}>
              <span className="diag-label">{t.diagChecks[key]}</span>
              <span className="diag-val" style={{ color: done ? qualityColor(key, val) : "#555" }}>
                {done ? val : <span className="diag-spinner">⟳</span>}
              </span>
            </div>
          );
        })}
      </div>

      {/* Gateway found */}
      {gateway && (
        <div className="gateway-card">
          <span className="gw-label">🔍 Router Found:</span>
          <span className="gw-addr">{gateway}</span>
        </div>
      )}

      <div className="btn-row" style={{ marginTop: "auto", paddingTop: "12px" }}>
        <button className="btn-ghost" onClick={() => { abortRef.current = true; onBack(); }}>
          ← {t.backBtn}
        </button>
        {phase === "done" && (
          <button className="btn-primary" onClick={() => onNext(gateway)}>
            {t.configBtn}
          </button>
        )}
      </div>
    </div>
  );
}

// ─── Configuration Screen (per network type) ──────────────────────────────────
function ConfigScreen({ t, networkType, provider, gateway, onBack }) {
  const [openIdx, setOpenIdx] = useState(null);
  const sections = t.configSections[networkType] ?? [];

  // Use detected gateway first, then provider-specific URL, then fallback
  const primaryUrl = gateway
    ? `http://${gateway}`
    : provider?.adminUrl ?? "http://192.168.1.1";
  const altUrl = provider?.altUrl ?? null;

  return (
    <div className="screen-inner">
      <h2 className="screen-heading center-text">{t.configTitle}</h2>
      <p className="screen-subheading center-text">
        {t.configIntro[networkType]}{provider ? ` · ${provider.label}` : ""}
      </p>

      {/* Provider admin panel card */}
      <div className="admin-card">
        <div className="admin-card-header">
          <span className="admin-card-icon">🔐</span>
          <div>
            <div className="admin-card-title">{t.openAdmin}</div>
            <div className="admin-card-note">{provider?.note ?? t.adminNote}</div>
          </div>
        </div>

        {/* Credentials row */}
        <div className="cred-row">
          <div className="cred-item">
            <span className="cred-label">{t.credUser}</span>
            <span className="cred-val">{provider?.defaultUser ?? "admin"}</span>
          </div>
          <div className="cred-divider" />
          <div className="cred-item">
            <span className="cred-label">{t.credPass}</span>
            <span className="cred-val">{provider?.defaultPass ?? "admin"}</span>
          </div>
        </div>

        {/* Primary URL button */}
        <button className="admin-url-btn primary-url"
          onClick={() => window.open(primaryUrl, "_blank")}>
          <span className="url-text">{primaryUrl}</span>
          <span className="url-arrow">↗</span>
        </button>

        {/* Alt URL button if exists */}
        {altUrl && altUrl !== primaryUrl && (
          <button className="admin-url-btn alt-url"
            onClick={() => window.open(altUrl, "_blank")}>
            <span className="url-label-alt">{t.altUrl}:</span>
            <span className="url-text">{altUrl}</span>
            <span className="url-arrow">↗</span>
          </button>
        )}

        {/* Gateway detected note */}
        {gateway && (
          <div className="gateway-detected">
            ✅ {t.gatewayFound}: <strong>{gateway}</strong>
          </div>
        )}
      </div>

      {/* Accordion sections */}
      <div className="config-list">
        {sections.map((sec, i) => (
          <div key={i} className={`config-section ${openIdx === i ? "open" : ""}`}>
            <button className="config-header" onClick={() => setOpenIdx(openIdx === i ? null : i)}>
              <span className="config-icon">{sec.icon}</span>
              <span className="config-title">{sec.title}</span>
              <span className="config-arrow">{openIdx === i ? "▲" : "▼"}</span>
            </button>
            {openIdx === i && (
              <div className="config-steps">
                {sec.steps.map((step, j) => (
                  <div key={j} className="config-step">
                    <span className="step-num">{j + 1}</span>
                    <span className="step-text">{step}</span>
                  </div>
                ))}
              </div>
            )}
          </div>
        ))}
      </div>

      <div className="btn-row" style={{ paddingTop: "10px" }}>
        <button className="btn-ghost" onClick={onBack}>← {t.backBtn}</button>
      </div>
    </div>
  );
}

// ─── Tips & About ─────────────────────────────────────────────────────────────
function TipsScreen({ t, onNext }) {
  return (
    <div className="screen-inner">
      <h2 className="screen-heading center-text" style={{marginBottom:"16px"}}>{t.tipsTitle}</h2>
      <ul className="tips-list">
        {t.tips.map((tip, i) => (
          <li key={i} className="tip-item" style={{ animationDelay: `${i * 0.07}s` }}>
            <span className="tip-num">{String(i + 1).padStart(2, "0")}</span>
            <span>{tip}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

function AboutScreen({ t, onRestart }) {
  return (
    <div className="screen-inner">
      <div className="about-top">
        <div className="about-badge">🦊</div>
        <h2 className="screen-heading center-text">{t.aboutTitle}</h2>
        <div className="about-divider" />
        <p className="about-text">{t.aboutP1}</p>
        <p className="about-text">
          {t.aboutP2.split("Mwasa Inc.").map((part, i, arr) =>
            i < arr.length - 1
              ? <span key={i}>{part}<strong>Mwasa Inc.</strong></span>
              : <span key={i}>{part}</span>
          )}
        </p>
        <button className="btn-ghost restart-btn" onClick={onRestart}>{t.restartBtn}</button>
      </div>
      <div className="about-footer-band">
        <span>{t.footerRights}</span>
        <span className="footer-sep">·</span><span>© 2026</span>
        <span className="footer-sep">·</span><span>Mwasa Inc.</span>
      </div>
    </div>
  );
}

// ─── Speed Test Screen ────────────────────────────────────────────────────────
function SpeedTestScreen({ t, onBack }) {
  const [phase,   setPhase]   = useState("idle");
  const [ping,    setPing]    = useState(null);
  const [dlSpeed, setDlSpeed] = useState(0);
  const [ulSpeed, setUlSpeed] = useState(0);
  const [netInfo, setNetInfo] = useState(null);
  const [infoMsg, setInfoMsg] = useState("");
  const abortRef = useRef(false);

  const reset = () => { abortRef.current = false; setPing(null); setDlSpeed(0); setUlSpeed(0); setNetInfo(null); setInfoMsg(""); setPhase("idle"); };

  const runTest = async () => {
    abortRef.current = false; setPhase("ping"); setInfoMsg(t.phaseLatency);
    setPing(null); setDlSpeed(0); setUlSpeed(0);
    const pingMs = await measurePing();
    if (abortRef.current) return;
    setPing(pingMs);
    setPhase("download"); setInfoMsg(t.phaseDownload);
    fetchIPInfo().then(info => { if (!abortRef.current) setNetInfo({ ...getBrowserConnInfo(), ...info }); });
    await measureDownload((mbps) => { if (!abortRef.current) setDlSpeed(mbps); });
    if (abortRef.current) return;
    setPhase("upload"); setInfoMsg(t.phaseUpload);
    await measureUpload((mbps) => { if (!abortRef.current) setUlSpeed(mbps); });
    if (abortRef.current) return;
    setPhase("done"); setInfoMsg(t.phaseDone);
  };

  const qualityLabel = { "slow-2g": "Slow 2G 🔴","2g":"2G 🟠","3g":"3G 🟡","4g":"4G / LTE 🟢" };
  const activeSpeed = phase === "upload" ? ulSpeed : dlSpeed;
  const maxSpeed    = phase === "upload" ? 50 : 100;
  const arcPct      = Math.min(activeSpeed / maxSpeed, 1);
  const CIRC        = 339.3;

  return (
    <div className="screen-inner">
      <h2 className="screen-heading center-text">{t.speedTitle}</h2>
      <p className="screen-subheading center-text">{phase === "idle" ? t.speedSub : infoMsg}</p>
      <div className="speed-ring-wrap">
        <div className={`speed-ring ${phase !== "idle" && phase !== "done" ? "active" : ""}`}
          onClick={phase === "idle" ? runTest : undefined}
          style={{ cursor: phase === "idle" ? "pointer" : "default" }}>
          <svg className="speed-circle" viewBox="0 0 120 120">
            <circle cx="60" cy="60" r="54" fill="none" stroke="rgba(255,255,255,0.06)" strokeWidth="8" />
            <circle cx="60" cy="60" r="54" fill="none"
              stroke={phase === "upload" ? "#2196F3" : "#FF6F00"}
              strokeWidth="8" strokeLinecap="round"
              strokeDasharray={CIRC} strokeDashoffset={CIRC * (1 - arcPct)}
              transform="rotate(-90 60 60)" style={{ transition: "stroke-dashoffset 0.2s, stroke 0.4s" }} />
          </svg>
          <div className="speed-center">
            {phase === "idle"     && <span className="speed-tap">{t.tapStart[0]}<br />{t.tapStart[1]}</span>}
            {(phase === "download" || phase === "ping") && <span className="speed-num pulse">{Math.round(dlSpeed)}<small>Mbps</small></span>}
            {phase === "upload"   && <span className="speed-num upload">{Math.round(ulSpeed)}<small>Mbps</small></span>}
            {phase === "done"     && <span className="speed-num done">{Math.round(dlSpeed)}<small>Mbps</small></span>}
          </div>
        </div>
        <div className="phase-row">
          {["ping","download","upload"].map((p) => (
            <div key={p} className={`phase-dot ${phase === p ? "active" : ""} ${(p==="ping" && ["download","upload","done"].includes(phase)) || (p==="download" && ["upload","done"].includes(phase)) || (p==="upload" && phase==="done") ? "done" : ""}`} />
          ))}
        </div>
      </div>
      {(phase === "done" || dlSpeed > 0 || ping !== null) && (
        <div className="speed-stats">
          {[{ icon:"↓", val: Math.round(dlSpeed), unit:"Mbps", name:t.download, cls: (phase==="download"||phase==="done")?"lit":"" },
            { icon:"↑", val: Math.round(ulSpeed), unit:"Mbps", name:t.upload,   cls: (phase==="upload"||phase==="done")?"lit upload-lit":"", iconCls:"upload-icon" },
            { icon:"◎", val: ping??  "—",          unit:"ms",   name:t.ping,    cls: ping!==null?"lit ping-lit":"", iconCls:"ping-icon" },
          ].map((s) => (
            <div key={s.name} className={`stat-card ${s.cls}`}>
              <span className={`stat-icon ${s.iconCls??""}`}>{s.icon}</span>
              <span className="stat-val">{s.val}</span>
              <span className="stat-unit">{s.unit}</span>
              <span className="stat-name">{s.name}</span>
            </div>
          ))}
        </div>
      )}
      {netInfo && (
        <div className="net-info-panel">
          <h3 className="net-info-title">🌐 {t.netInfoTitle}</h3>
          <div className="net-info-grid">
            {netInfo.ip      && <div className="net-info-row"><span className="ni-label">{t.yourIP}</span><span className="ni-val font-mono">{netInfo.ip}</span></div>}
            {netInfo.isp     && <div className="net-info-row"><span className="ni-label">{t.isp}</span><span className="ni-val">{netInfo.isp}</span></div>}
            {netInfo.country && <div className="net-info-row"><span className="ni-label">{t.country}</span><span className="ni-val">{netInfo.country}</span></div>}
            {netInfo.effectiveType && <div className="net-info-row"><span className="ni-label">{t.effectiveType}</span><span className="ni-val">{qualityLabel[netInfo.effectiveType]??netInfo.effectiveType}</span></div>}
          </div>
        </div>
      )}
      <div className="btn-row">
        <button className="btn-ghost" onClick={() => { abortRef.current = true; reset(); onBack(); }}>← {t.backBtn}</button>
        {phase === "done" && <button className="btn-primary" onClick={runTest}>{t.retestBtn}</button>}
      </div>
    </div>
  );
}

// ─── Bottom Navigation Bar ────────────────────────────────────────────────────
function BottomNav({ t, screen, onNavigate }) {
  const tabs = [
    { id: "network", icon: "🏠", label: t.navHome },
    { id: "tips",    icon: "💡", label: t.navTips },
    { id: "about",   icon: "ℹ️",  label: t.navAbout },
  ];
  // which tab is "active" — map current screen to a tab
  const activeTab =
    ["network","provider","diag","config","speed"].includes(screen) ? "network" :
    screen === "tips"  ? "tips"  :
    screen === "about" ? "about" : "network";

  return (
    <nav className="bottom-nav">
      {tabs.map((tab) => (
        <button
          key={tab.id}
          className={`bottom-nav-btn ${activeTab === tab.id ? "active" : ""}`}
          onClick={() => onNavigate(tab.id)}
        >
          <span className="bnav-icon">{tab.icon}</span>
          <span className="bnav-label">{tab.label}</span>
        </button>
      ))}
    </nav>
  );
}

// ─── App Shell ────────────────────────────────────────────────────────────────
export default function App() {
  const [screen,       setScreen]       = useState("intro");
  const [lang,         setLang]         = useState("swahili");
  const [networkType,  setNetworkType]  = useState("wifi");
  const [provider,     setProvider]     = useState(null); // full provider object
  const [gateway,      setGateway]      = useState(null);
  const [visible,      setVisible]      = useState(true);

  const t = T[lang];

  const go = (next) => {
    setVisible(false);
    setTimeout(() => { setScreen(next); setVisible(true); }, 380);
  };

  useEffect(() => {
    if (screen === "intro") { const ti = setTimeout(() => go("brand"), 2500); return () => clearTimeout(ti); }
    if (screen === "brand") { const ti = setTimeout(() => go("lang"),  3000); return () => clearTimeout(ti); }
  }, [screen]);

  const handleLang    = (chosen) => { setLang(chosen); go("network"); };
  const handleNetwork = (type)   => { setNetworkType(type); go(type === "speedtest" ? "speed" : "provider"); };
  const handleProvider = (prov)  => { setProvider(prov); go("diag"); };
  const handleDiagDone = (gw)    => { setGateway(gw); go("config"); };

  // Bottom nav — go to tab, remember where to come back from
  const handleNavTab = (tabId) => {
    if (tabId === "network") go("network");
    else go(tabId);
  };

  const providerTitle = t.providerTitles[networkType] ?? "NETWORK";
  const showNav = !["intro","brand","lang"].includes(screen);

  return (
    <div className="app-shell">
      <div className="bg-blob blob-1" /><div className="bg-blob blob-2" />
      <div className="device-frame">
        {showNav && (
          <div className="lang-badge">{lang === "swahili" ? "🇹🇿 SW" : "🇬🇧 EN"}</div>
        )}
        <div className={`screen-wrap ${visible ? "vis" : "hid"} ${showNav ? "with-nav" : ""}`}>
          {screen === "intro"    && <IntroScreen      t={t} />}
          {screen === "brand"    && <BrandingScreen   t={t} />}
          {screen === "lang"     && <LanguageScreen   onNext={handleLang} />}
          {screen === "network"  && <NetworkTypeScreen t={t} onSelect={handleNetwork} />}
          {screen === "provider" && (
            <ProviderScreen t={t} title={providerTitle} networkType={networkType}
              onNext={handleProvider} onBack={() => go("network")} />
          )}
          {screen === "diag" && (
            <DiagnosticScreen t={t} networkType={networkType} provider={provider}
              onNext={handleDiagDone} onBack={() => go("provider")} />
          )}
          {screen === "config" && (
            <ConfigScreen t={t} networkType={networkType} provider={provider}
              gateway={gateway} onBack={() => go("diag")} />
          )}
          {screen === "tips"  && <TipsScreen  t={t} onNext={() => go("about")} />}
          {screen === "about" && <AboutScreen t={t} onRestart={() => go("intro")} />}
          {screen === "speed" && <SpeedTestScreen t={t} onBack={() => go("network")} />}
        </div>
        {showNav && (
          <BottomNav t={t} screen={screen} onNavigate={handleNavTab} />
        )}
      </div>
    </div>
  );
}
