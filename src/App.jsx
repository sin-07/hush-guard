import { useEffect, useMemo, useRef, useState } from "react";
import {
  Activity,
  ArrowUp,
  Banknote,
  Check,
  ChevronRight,
  Eye,
  EyeOff,
  Fingerprint,
  HeartPulse,
  Languages,
  LocateFixed,
  LockKeyhole,
  MapPin,
  Mic,
  MicOff,
  Radio,
  ShieldCheck,
  Sparkles,
  Stethoscope,
  Volume2,
  Waves,
  X,
} from "lucide-react";

const copy = {
  en: {
    protected: "Protected session",
    navAssistant: "Assistant",
    navSignals: "Live signals",
    navAudit: "Privacy audit",
    privacyNow: "Privacy now",
    contextLabel: "Current context",
    modeSuffix: "mode",
    confidence: "confidence",
    modes: { private: "Private", public: "Public", uncertain: "Cautious" },
    listening: "Listening to ambient level",
    notListening: "Ambient signal unavailable",
    reasonPrivate: "Known place and low shared-space risk",
    reasonPublic: "Shared-space signals detected",
    reasonUncertain: "Some context signals are unavailable",
    ask: "Ask about banking or healthcare…",
    examples: ["What is my bank balance?", "Read my latest test result", "Show my recent transaction"],
    greeting: "Good evening, Dev.",
    assistantLabel: "Private voice assistant",
    ready: "Ready when you are",
    intro: "Ask naturally. I’ll decide what is safe to say out loud.",
    enableTitle: "Let HushGuard read the room",
    enableBody: "Microphone level and coarse location help protect sensitive replies. Raw audio never leaves this browser.",
    enable: "Enable context protection",
    later: "Use limited mode",
    mic: "Microphone",
    location: "Location",
    permissionsLabel: "Permissions",
    managePermissions: "Manage permissions",
    allowed: "Allowed",
    limited: "Limited",
    model: "Decision engine",
    live: "Live",
    scenario: "Demo environment",
    scenarioNote: "Simulates nearby people and place signals for the hackathon demo.",
    scenarios: { home: "Home", cab: "Public cab", cafe: "Café", clinic: "Clinic waiting room" },
    secureTitle: "Sensitive details protected",
    reveal: "Reveal on screen",
    hide: "Hide details",
    speakSafe: "Play safe response",
    why: "Why this mode?",
    noRetention: "No conversation retained",
    gemini: "Gemini assessment",
    rules: "Protected fallback",
    blocked: "disclosures blocked",
    menu: "Context console",
    signalMap: "Signal map",
    ambientLevel: "Ambient level",
    nearbyPeople: "Nearby people",
    policyRisk: "Policy risk",
    modelLabel: "Model",
    thisSession: "This session",
    audioOnly: "Audio level only",
    coarseOnly: "Coarse signal only",
    neverRetained: "Never retained",
    signalValues: { quiet: "quiet", moderate: "moderate", loud: "loud", none: "none", multiple: "multiple", unknown: "unknown" },
    thinking: "Assessing privacy risk…",
    permissionDenied: "Permission was not granted. HushGuard will stay cautious.",
    manualOn: "Manual privacy is on. All details stay silent.",
    manualOff: "Manual privacy disabled.",
  },
  hi: {
    protected: "सुरक्षित सत्र",
    navAssistant: "सहायक",
    navSignals: "लाइव संकेत",
    navAudit: "प्राइवेसी ऑडिट",
    privacyNow: "अभी गोपनीय",
    contextLabel: "मौजूदा परिवेश",
    modeSuffix: "मोड",
    confidence: "विश्वास",
    modes: { private: "निजी", public: "सार्वजनिक", uncertain: "सावधान" },
    listening: "आसपास के ध्वनि स्तर की जांच जारी",
    notListening: "ध्वनि संकेत उपलब्ध नहीं",
    reasonPrivate: "पहचानी जगह और साझा स्थान का कम जोखिम",
    reasonPublic: "साझा स्थान के संकेत मिले",
    reasonUncertain: "कुछ परिवेश संकेत उपलब्ध नहीं हैं",
    ask: "बैंकिंग या स्वास्थ्य के बारे में पूछें…",
    examples: ["मेरे बैंक खाते का बैलेंस क्या है?", "मेरी नवीनतम जांच रिपोर्ट पढ़ें", "मेरा हाल का लेनदेन दिखाएं"],
    greeting: "नमस्ते, देव।",
    assistantLabel: "निजी वॉइस सहायक",
    ready: "आप पूछ सकते हैं",
    intro: "स्वाभाविक रूप से पूछें। मैं तय करूंगा कि क्या बोलना सुरक्षित है।",
    enableTitle: "HushGuard को परिवेश समझने दें",
    enableBody: "माइक्रोफोन का ध्वनि स्तर और अनुमानित स्थान निजी जवाब सुरक्षित रखने में मदद करते हैं। ऑडियो इस ब्राउज़र से बाहर नहीं जाता।",
    enable: "परिवेश सुरक्षा चालू करें",
    later: "सीमित मोड इस्तेमाल करें",
    mic: "माइक्रोफोन",
    location: "स्थान",
    permissionsLabel: "अनुमतियां",
    managePermissions: "अनुमतियां प्रबंधित करें",
    allowed: "अनुमति है",
    limited: "सीमित",
    model: "निर्णय इंजन",
    live: "लाइव",
    scenario: "डेमो परिवेश",
    scenarioNote: "हैकाथॉन डेमो के लिए आसपास के लोगों और स्थान के संकेतों का अनुकरण।",
    scenarios: { home: "घर", cab: "सार्वजनिक कैब", cafe: "कैफ़े", clinic: "क्लिनिक प्रतीक्षा कक्ष" },
    secureTitle: "संवेदनशील विवरण सुरक्षित हैं",
    reveal: "स्क्रीन पर देखें",
    hide: "विवरण छिपाएं",
    speakSafe: "सुरक्षित जवाब सुनें",
    why: "यह मोड क्यों?",
    noRetention: "बातचीत सेव नहीं होती",
    gemini: "Gemini आकलन",
    rules: "सुरक्षित फॉलबैक",
    blocked: "जानकारियां रोकी गईं",
    menu: "परिवेश कंसोल",
    signalMap: "संकेत मानचित्र",
    ambientLevel: "ध्वनि स्तर",
    nearbyPeople: "आसपास के लोग",
    policyRisk: "गोपनीयता जोखिम",
    modelLabel: "मॉडल",
    thisSession: "इस सत्र में",
    audioOnly: "केवल ध्वनि स्तर",
    coarseOnly: "केवल अनुमानित संकेत",
    neverRetained: "कभी सेव नहीं होता",
    signalValues: { quiet: "शांत", moderate: "मध्यम", loud: "तेज़", none: "कोई नहीं", multiple: "कई लोग", unknown: "अज्ञात" },
    thinking: "गोपनीयता जोखिम की जांच…",
    permissionDenied: "अनुमति नहीं मिली। HushGuard सावधान मोड में रहेगा।",
    manualOn: "मैनुअल प्राइवेसी चालू है। सभी विवरण मौन रहेंगे।",
    manualOff: "मैनुअल प्राइवेसी बंद है।",
  },
};

const scenarioSignals = {
  home: { noiseLevel: "quiet", nearbyPeople: "none", risk: 12 },
  cab: { noiseLevel: "loud", nearbyPeople: "multiple", risk: 92 },
  cafe: { noiseLevel: "moderate", nearbyPeople: "multiple", risk: 79 },
  clinic: { noiseLevel: "moderate", nearbyPeople: "unknown", risk: 58 },
};

function modeFromRisk(risk, limited, manualPrivacy) {
  if (manualPrivacy) return "public";
  if (limited || (risk >= 28 && risk < 62)) return "uncertain";
  return risk >= 62 ? "public" : "private";
}

function PermissionItem({ icon: Icon, label, granted }) {
  return (
    <div className="permission-item">
      <span className={`permission-icon ${granted ? "is-on" : ""}`}><Icon size={16} /></span>
      <span>{label}</span>
      <span className={`permission-state ${granted ? "is-on" : ""}`}>{granted ? <Check size={13} /> : <X size={13} />}</span>
    </div>
  );
}

function PrivacyDial({ mode, confidence, t }) {
  const degrees = Math.max(16, Math.min(360, confidence * 360));
  return (
    <div className={`privacy-dial mode-${mode}`} style={{ "--dial-progress": `${degrees}deg` }}>
      <div className="dial-ticks" />
      <div className="dial-core">
        <ShieldCheck size={25} strokeWidth={1.7} />
        <span className="dial-mode">{t.modes[mode]}</span>
        <span className="dial-confidence">{Math.round(confidence * 100)}% {t.confidence}</span>
      </div>
      <span className="dial-pulse" />
    </div>
  );
}

function SecureCard({ data, revealed, setRevealed, t, domain }) {
  return (
    <article className={`secure-card ${revealed ? "is-revealed" : ""}`}>
      <div className="secure-card-head">
        <span className="secure-domain-icon">{domain === "healthcare" ? <HeartPulse size={17} /> : <Banknote size={17} />}</span>
        <div>
          <span className="eyebrow">{data.eyebrow}</span>
          <h3>{t.secureTitle}</h3>
        </div>
        <LockKeyhole size={18} />
      </div>
      <div className={`secure-content ${revealed ? "" : "is-masked"}`} aria-hidden={!revealed}>
        <span>{data.title}</span>
        <strong>{data.primary}</strong>
        <p>{data.secondary}</p>
        <small>{data.detail}</small>
      </div>
      <button className="reveal-button" onClick={() => setRevealed((value) => !value)}>
        {revealed ? <EyeOff size={17} /> : <Fingerprint size={18} />}
        {revealed ? t.hide : t.reveal}
      </button>
    </article>
  );
}

function App() {
  const [language, setLanguage] = useState("en");
  const [showPermissions, setShowPermissions] = useState(true);
  const [micGranted, setMicGranted] = useState(false);
  const [locationGranted, setLocationGranted] = useState(false);
  const [scenario, setScenario] = useState("cab");
  const [manualPrivacy, setManualPrivacy] = useState(false);
  const [message, setMessage] = useState("");
  const [conversation, setConversation] = useState([]);
  const [loading, setLoading] = useState(false);
  const [revealed, setRevealed] = useState(false);
  const [listening, setListening] = useState(false);
  const [noiseValue, setNoiseValue] = useState(0);
  const [engineStatus, setEngineStatus] = useState({ geminiConfigured: false, model: "gemini-3.5-flash" });
  const [blockedCount, setBlockedCount] = useState(0);
  const [notice, setNotice] = useState("");
  const streamRef = useRef(null);
  const animationRef = useRef(null);
  const inputRef = useRef(null);
  const t = copy[language];

  useEffect(() => {
    fetch("/api/status").then((response) => response.json()).then(setEngineStatus).catch(() => {});
    return () => {
      if (streamRef.current) streamRef.current.getTracks().forEach((track) => track.stop());
      if (animationRef.current) cancelAnimationFrame(animationRef.current);
    };
  }, []);

  const signal = scenarioSignals[scenario];
  const limited = !micGranted || !locationGranted;
  const effectiveRisk = Math.min(100, signal.risk + (limited ? 8 : 0));
  const mode = modeFromRisk(effectiveRisk, limited, manualPrivacy);
  const confidence = mode === "uncertain" ? 0.68 : Math.min(0.96, 0.78 + Math.abs(effectiveRisk - 45) / 170);
  const latest = conversation.at(-1)?.response;

  const contextReason = useMemo(() => {
    if (mode === "private") return t.reasonPrivate;
    if (mode === "public") return t.reasonPublic;
    return t.reasonUncertain;
  }, [mode, t]);

  const monitorAudio = (stream) => {
    const AudioContext = window.AudioContext || window.webkitAudioContext;
    const audioContext = new AudioContext();
    const analyser = audioContext.createAnalyser();
    analyser.fftSize = 256;
    audioContext.createMediaStreamSource(stream).connect(analyser);
    const data = new Uint8Array(analyser.frequencyBinCount);
    const sample = () => {
      analyser.getByteFrequencyData(data);
      const average = data.reduce((sum, value) => sum + value, 0) / data.length;
      setNoiseValue(Math.min(100, Math.round(average * 1.7)));
      animationRef.current = requestAnimationFrame(sample);
    };
    sample();
  };

  const requestPermissions = async () => {
    let micOk = false;
    let locationOk = false;
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      streamRef.current = stream;
      monitorAudio(stream);
      micOk = true;
      setMicGranted(true);
    } catch {
      setMicGranted(false);
    }

    if ("geolocation" in navigator) {
      await new Promise((resolve) => {
        navigator.geolocation.getCurrentPosition(
          () => { locationOk = true; setLocationGranted(true); resolve(); },
          () => { setLocationGranted(false); resolve(); },
          { enableHighAccuracy: false, timeout: 7000, maximumAge: 300000 },
        );
      });
    }
    setShowPermissions(false);
    if (!micOk || !locationOk) setNotice(t.permissionDenied);
  };

  const speak = (text) => {
    if (!("speechSynthesis" in window) || !text) return;
    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = language === "hi" ? "hi-IN" : "en-IN";
    const voices = window.speechSynthesis.getVoices();
    utterance.voice = voices.find((voice) => voice.lang === utterance.lang) || null;
    utterance.rate = 0.96;
    window.speechSynthesis.speak(utterance);
  };

  const startVoiceInput = () => {
    const Recognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!Recognition) {
      setNotice(language === "hi" ? "इस ब्राउज़र में वॉइस इनपुट उपलब्ध नहीं है।" : "Voice input is not available in this browser.");
      return;
    }
    const recognition = new Recognition();
    recognition.lang = language === "hi" ? "hi-IN" : "en-IN";
    recognition.interimResults = true;
    recognition.onstart = () => setListening(true);
    recognition.onend = () => setListening(false);
    recognition.onerror = () => setListening(false);
    recognition.onresult = (event) => {
      setMessage(Array.from(event.results).map((result) => result[0].transcript).join(""));
    };
    recognition.start();
  };

  const submit = async (text = message) => {
    if (!text.trim() || loading) return;
    const cleanMessage = text.trim();
    setMessage("");
    setLoading(true);
    setRevealed(false);
    try {
      const response = await fetch("/api/assistant", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          message: cleanMessage,
          language,
          context: {
            scenario,
            noiseLevel: signal.noiseLevel,
            nearbyPeople: signal.nearbyPeople,
            microphoneGranted: micGranted,
            locationGranted,
            manualPrivacy,
            liveNoiseReading: noiseValue,
          },
        }),
      });
      if (!response.ok) throw new Error("Request failed");
      const result = await response.json();
      setConversation((items) => [...items, { message: cleanMessage, response: result }]);
      if (["secure_visual", "silent_secure", "redacted_voice"].includes(result.allowedOutputMode)) {
        setBlockedCount((count) => count + 1);
      }
      if (result.allowedOutputMode !== "silent_secure") speak(result.safeSpokenText);
    } catch {
      setNotice(language === "hi" ? "सहायक से संपर्क नहीं हो सका। सर्वर जांचें।" : "Could not reach the assistant. Check the server.");
    } finally {
      setLoading(false);
    }
  };

  const toggleManualPrivacy = () => {
    setManualPrivacy((value) => !value);
    setNotice(!manualPrivacy ? t.manualOn : t.manualOff);
  };

  return (
    <div className="app-shell">
      <header className="topbar">
        <a className="brand" href="#top" aria-label="HushGuard home">
          <span className="brand-mark"><Waves size={20} /></span>
          <span>Hush<span>Guard</span></span>
        </a>
        <div className="session-state"><span className="live-dot" /> {t.protected}</div>
        <div className="top-actions">
          <button className="language-toggle" onClick={() => setLanguage(language === "en" ? "hi" : "en")}>
            <Languages size={16} /> {language === "en" ? "हिंदी" : "English"}
          </button>
          <button className={`privacy-button ${manualPrivacy ? "is-active" : ""}`} onClick={toggleManualPrivacy}>
            <LockKeyhole size={15} /> {t.privacyNow}
          </button>
          <div className="avatar" aria-label="Dev profile">D</div>
        </div>
      </header>

      <aside className="sidebar">
        <nav>
          <a href="#assistant" className="nav-item is-active"><Sparkles size={17} />{t.navAssistant}</a>
          <a href="#signals" className="nav-item"><Activity size={17} />{t.navSignals}</a>
          <a href="#audit" className="nav-item"><ShieldCheck size={17} />{t.navAudit}</a>
        </nav>

        <div className="sidebar-spacer" />
        <div className="permission-stack">
          <span className="micro-label">{t.permissionsLabel}</span>
          <PermissionItem icon={Mic} label={t.mic} granted={micGranted} />
          <PermissionItem icon={MapPin} label={t.location} granted={locationGranted} />
          <button className="manage-permissions" onClick={() => setShowPermissions(true)}>
            {t.managePermissions} <ChevronRight size={14} />
          </button>
        </div>
        <div className="retention-note"><LockKeyhole size={14} /><span>{t.noRetention}</span></div>
      </aside>

      <main id="assistant">
        <section className="context-stage" id="signals">
          <div className="stage-copy">
            <span className="section-kicker"><Radio size={13} /> {t.contextLabel}</span>
            <h1>{t.modes[mode]}<em> {t.modeSuffix}</em></h1>
            <p>{contextReason}</p>
            <div className="signal-line">
              <span><Waves size={15} />{micGranted ? t.listening : t.notListening}</span>
              <div className="mini-wave" aria-hidden="true">
                {[.4, .65, .3, .9, .55, .75, .25, .6, .4, .8, .35, .55].map((height, index) => (
                  <i key={index} style={{ height: `${Math.max(3, height * (micGranted ? 18 + noiseValue / 4 : 6))}px` }} />
                ))}
              </div>
            </div>
          </div>
          <PrivacyDial mode={mode} confidence={confidence} t={t} />
          <div className="stage-index">HG / 01</div>
        </section>

        <div className="workspace-grid">
          <section className="conversation-panel">
            <div className="panel-head">
              <div>
                <span className="micro-label">{t.assistantLabel}</span>
                <h2>{t.greeting}</h2>
                <p>{t.intro}</p>
              </div>
              <span className={`engine-pill ${engineStatus.geminiConfigured ? "is-gemini" : ""}`}>
                <Sparkles size={13} /> {engineStatus.geminiConfigured ? t.gemini : t.rules}
              </span>
            </div>

            <div className="conversation-body" aria-live="polite">
              {!conversation.length && !loading && (
                <div className="empty-conversation">
                  <div className="orb"><Waves size={27} /></div>
                  <span>{t.ready}</span>
                </div>
              )}
              {conversation.map((turn, index) => (
                <div className="turn" key={`${turn.message}-${index}`}>
                  <div className="user-bubble">{turn.message}</div>
                  <div className="assistant-response">
                    <div className="assistant-badge"><ShieldCheck size={15} /></div>
                    <div>
                      <p>{turn.response.safeSpokenText}</p>
                      <button className="text-button" onClick={() => speak(turn.response.safeSpokenText)}>
                        <Volume2 size={14} /> {t.speakSafe}
                      </button>
                    </div>
                  </div>
                  <SecureCard
                    data={turn.response.secureData}
                    domain={turn.response.domain}
                    revealed={index === conversation.length - 1 && revealed}
                    setRevealed={setRevealed}
                    t={t}
                  />
                </div>
              ))}
              {loading && (
                <div className="thinking-row"><span className="thinking-dot" /><span className="thinking-dot" /><span className="thinking-dot" />{t.thinking}</div>
              )}
            </div>

            <div className="suggestions">
              {t.examples.map((example) => <button key={example} onClick={() => submit(example)}>{example}</button>)}
            </div>
            <form className="composer" onSubmit={(event) => { event.preventDefault(); submit(); }}>
              <button type="button" className={`mic-button ${listening ? "is-listening" : ""}`} onClick={startVoiceInput} aria-label="Voice input">
                {listening ? <MicOff size={20} /> : <Mic size={20} />}
              </button>
              <input ref={inputRef} value={message} onChange={(event) => setMessage(event.target.value)} placeholder={t.ask} />
              <button className="send-button" type="submit" disabled={!message.trim() || loading} aria-label="Send"><ArrowUp size={19} /></button>
            </form>
          </section>

          <aside className="context-console" id="audit">
            <div className="console-head">
              <div><span className="micro-label">{t.menu}</span><h2>{t.signalMap}</h2></div>
              <span className="live-badge"><span />{t.live}</span>
            </div>

            <div className="signal-map">
              <div className="radar-ring ring-1" />
              <div className="radar-ring ring-2" />
              <div className="radar-ring ring-3" />
              <span className="radar-center"><LocateFixed size={18} /></span>
              <span className="signal-node node-a"><Mic size={13} /></span>
              <span className="signal-node node-b"><MapPin size={13} /></span>
              <span className="signal-node node-c"><Activity size={13} /></span>
            </div>

            <div className="scenario-control">
              <label htmlFor="scenario">{t.scenario}</label>
              <div className="select-wrap">
                <select id="scenario" value={scenario} onChange={(event) => { setScenario(event.target.value); setRevealed(false); }}>
                  {Object.entries(t.scenarios).map(([value, label]) => <option value={value} key={value}>{label}</option>)}
                </select>
                <ChevronRight size={15} />
              </div>
              <p>{t.scenarioNote}</p>
            </div>

            <div className="risk-list">
              <div><span>{t.ambientLevel}</span><strong>{t.signalValues[signal.noiseLevel]}</strong></div>
              <div><span>{t.nearbyPeople}</span><strong>{t.signalValues[signal.nearbyPeople]}</strong></div>
              <div><span>{t.policyRisk}</span><strong>{effectiveRisk}/100</strong></div>
              <div><span>{t.modelLabel}</span><strong>{engineStatus.geminiConfigured ? engineStatus.model : t.rules}</strong></div>
            </div>

            <div className="metric-card">
              <span className="metric-number">{String(blockedCount).padStart(2, "0")}</span>
              <div><strong>{t.blocked}</strong><small>{t.thisSession}</small></div>
            </div>

            {latest && (
              <details className="decision-details">
                <summary>{t.why}<ChevronRight size={14} /></summary>
                <p>{latest.explanation}</p>
                <div className="reason-chips">{latest.reasons?.slice(0, 4).map((reason) => <span key={reason}>{reason.replaceAll("_", " ")}</span>)}</div>
              </details>
            )}
          </aside>
        </div>
      </main>

      {showPermissions && (
        <div className="modal-backdrop" role="presentation">
          <section className="permission-modal" role="dialog" aria-modal="true" aria-labelledby="permission-title">
            <button className="modal-close" onClick={() => setShowPermissions(false)} aria-label="Close"><X size={18} /></button>
            <div className="permission-visual">
              <span className="permission-shield"><ShieldCheck size={35} /></span>
              <span className="orbit orbit-one"><Mic size={17} /></span>
              <span className="orbit orbit-two"><MapPin size={17} /></span>
              <span className="orbit orbit-three"><LockKeyhole size={17} /></span>
            </div>
            <span className="section-kicker">Context protection</span>
            <h2 id="permission-title">{t.enableTitle}</h2>
            <p>{t.enableBody}</p>
            <div className="permission-promise">
              <span><Mic size={16} /> {t.audioOnly}</span>
              <span><MapPin size={16} /> {t.coarseOnly}</span>
              <span><LockKeyhole size={16} /> {t.neverRetained}</span>
            </div>
            <button className="primary-action" onClick={requestPermissions}>{t.enable}<ArrowUp size={17} /></button>
            <button className="secondary-action" onClick={() => setShowPermissions(false)}>{t.later}</button>
          </section>
        </div>
      )}

      {notice && <button className="toast" onClick={() => setNotice("")}><ShieldCheck size={16} />{notice}<X size={14} /></button>}
    </div>
  );
}

export default App;
