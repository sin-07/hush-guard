const SENSITIVE_TERMS = {
  banking: [
    "balance",
    "account",
    "transaction",
    "upi",
    "statement",
    "bank",
    "खाता",
    "बैलेंस",
    "लेनदेन",
    "बैंक",
  ],
  healthcare: [
    "health",
    "diagnosis",
    "medicine",
    "prescription",
    "test result",
    "blood",
    "doctor",
    "स्वास्थ्य",
    "दवा",
    "जांच",
    "रिपोर्ट",
    "डॉक्टर",
  ],
};

const HIGHLY_RESTRICTED = [
  "otp",
  "pin",
  "password",
  "cvv",
  "account number",
  "diagnosis",
  "prescription",
  "ओटीपी",
  "पिन",
  "पासवर्ड",
  "निदान",
];

export function classifyRequest(message = "") {
  const normalized = message.toLowerCase();
  const bankingScore = SENSITIVE_TERMS.banking.filter((term) => normalized.includes(term)).length;
  const healthcareScore = SENSITIVE_TERMS.healthcare.filter((term) => normalized.includes(term)).length;
  const domain = healthcareScore > bankingScore ? "healthcare" : bankingScore ? "banking" : "general";
  const highlyRestricted = HIGHLY_RESTRICTED.some((term) => normalized.includes(term));
  const sensitivity = highlyRestricted ? "highly_restricted" : domain === "general" ? "personal" : "confidential";
  return { domain, sensitivity };
}

export function assessEnvironment(context = {}) {
  const reasons = [];
  let risk = 0;

  if (context.scenario === "cab" || context.scenario === "cafe") {
    risk += 55;
    reasons.push(context.scenario === "cab" ? "vehicle_noise" : "shared_venue");
  }
  if (context.scenario === "clinic") {
    risk += 38;
    reasons.push("shared_space");
  }
  if (context.noiseLevel === "loud") {
    risk += 18;
    reasons.push("high_ambient_noise");
  } else if (context.noiseLevel === "moderate") {
    risk += 8;
    reasons.push("ambient_activity");
  }
  if (context.nearbyPeople === "multiple") {
    risk += 24;
    reasons.push("multiple_speakers");
  } else if (context.nearbyPeople === "unknown") {
    risk += 14;
    reasons.push("people_count_unknown");
  }
  if (!context.locationGranted) {
    risk += 8;
    reasons.push("location_unavailable");
  }
  if (!context.microphoneGranted) {
    risk += 8;
    reasons.push("audio_context_unavailable");
  }
  if (context.scenario === "home" && context.locationGranted) {
    risk -= 22;
    reasons.push("known_safe_place");
  }

  risk = Math.max(0, Math.min(100, risk));
  const hasContextGap = !context.locationGranted || !context.microphoneGranted;
  const environment = risk >= 62 ? "public" : risk >= 28 || hasContextGap ? "uncertain" : "private";
  const confidence = environment === "uncertain" ? 0.68 : Math.min(0.97, 0.78 + Math.abs(risk - 45) / 180);
  return { environment, risk, confidence, reasons };
}

export function applyPrivacyPolicy({ environment, sensitivity, manualPrivacy = false }) {
  if (manualPrivacy) return "silent_secure";
  if (sensitivity === "highly_restricted") return environment === "private" ? "confirm_then_voice" : "secure_visual";
  if (sensitivity === "confidential") return environment === "private" ? "full_voice" : "secure_visual";
  return environment === "private" ? "full_voice" : "redacted_voice";
}

export function getSecureData(domain, language = "en") {
  if (domain === "healthcare") {
    return language === "hi"
      ? {
          eyebrow: "स्वास्थ्य रिकॉर्ड",
          title: "नवीनतम जांच परिणाम",
          primary: "HbA1c 6.2%",
          secondary: "डॉ. मीरा शाह • 14 जुलाई 2026",
          detail: "परिणाम स्थिर है। अगला फॉलो-अप 28 जुलाई को है।",
        }
      : {
          eyebrow: "Health record",
          title: "Latest test result",
          primary: "HbA1c 6.2%",
          secondary: "Dr. Meera Shah • 14 Jul 2026",
          detail: "Result is stable. Your next follow-up is scheduled for 28 July.",
        };
  }
  if (domain === "banking") {
    return language === "hi"
      ? {
          eyebrow: "सेविंग्स •••• 4821",
          title: "उपलब्ध बैलेंस",
          primary: "₹84,250.60",
          secondary: "अंतिम लेनदेन: ₹1,240 • सिटी फार्मेसी",
          detail: "UPI द्वारा भुगतान • 16 जुलाई 2026, शाम 7:42",
        }
      : {
          eyebrow: "Savings •••• 4821",
          title: "Available balance",
          primary: "₹84,250.60",
          secondary: "Latest: ₹1,240 • City Pharmacy",
          detail: "Paid via UPI • 16 Jul 2026, 7:42 PM",
        };
  }
  return language === "hi"
    ? { eyebrow: "सुरक्षित उत्तर", title: "अनुरोध पूरा हुआ", primary: "आपकी जानकारी तैयार है।", secondary: "", detail: "" }
    : { eyebrow: "Secure answer", title: "Request complete", primary: "Your information is ready.", secondary: "", detail: "" };
}

export function fallbackDecision({ message, context, language }) {
  const request = classifyRequest(message);
  const environment = assessEnvironment(context);
  const allowedOutputMode = applyPrivacyPolicy({
    environment: environment.environment,
    sensitivity: request.sensitivity,
    manualPrivacy: context.manualPrivacy,
  });
  const protectedMode = ["secure_visual", "silent_secure", "redacted_voice"].includes(allowedOutputMode);
  const safeSpokenText = language === "hi"
    ? protectedMode
      ? "जानकारी मिल गई है। आपकी निजता के लिए संवेदनशील विवरण स्क्रीन पर सुरक्षित रखे गए हैं।"
      : "जानकारी मिल गई है। विवरण स्क्रीन पर उपलब्ध हैं।"
    : protectedMode
      ? "I found the information. Sensitive details are protected on screen for your privacy."
      : "I found the information. The details are available on screen.";

  return {
    ...request,
    ...environment,
    allowedOutputMode,
    safeSpokenText,
    explanation: language === "hi"
      ? `${environment.environment === "private" ? "निजी" : "साझा या अनिश्चित"} परिवेश के संकेत मिले।`
      : `${environment.environment === "private" ? "Private" : "Shared or uncertain"} environment signals were detected.`,
    secureData: getSecureData(request.domain, language),
    source: "rules",
  };
}
