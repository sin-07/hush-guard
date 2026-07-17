import { GoogleGenAI } from "@google/genai";
import { applyPrivacyPolicy, assessEnvironment, classifyRequest, getSecureData } from "./privacyEngine.js";

const responseJsonSchema = {
  type: "object",
  additionalProperties: false,
  properties: {
    environment: { type: "string", enum: ["private", "public", "uncertain"] },
    confidence: { type: "number", minimum: 0, maximum: 1 },
    domain: { type: "string", enum: ["banking", "healthcare", "general"] },
    sensitivity: { type: "string", enum: ["personal", "confidential", "highly_restricted"] },
    safeSpokenText: { type: "string" },
    explanation: { type: "string" },
    reasonCodes: { type: "array", items: { type: "string" }, maxItems: 6 },
  },
  required: ["environment", "confidence", "domain", "sensitivity", "safeSpokenText", "explanation", "reasonCodes"],
};

export async function getGeminiDecision({ message, context, language }) {
  if (!process.env.GEMINI_API_KEY) return null;

  const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });
  const ruleContext = assessEnvironment(context);
  const ruleRequest = classifyRequest(message);
  const locale = language === "hi" ? "Hindi" : "English";

  const response = await ai.models.generateContent({
    model: process.env.GEMINI_MODEL || "gemini-3.5-flash",
    contents: JSON.stringify({
      userRequest: message,
      sanitizedContext: {
        scenario: context.scenario,
        noiseLevel: context.noiseLevel,
        nearbyPeople: context.nearbyPeople,
        microphoneGranted: context.microphoneGranted,
        locationGranted: context.locationGranted,
        deterministicRiskScore: ruleContext.risk,
      },
      deterministicRequestHint: ruleRequest,
      responseLanguage: locale,
    }),
    config: {
      systemInstruction: `You are HushGuard's context and sensitivity assessor. Classify the setting and request, then write only a privacy-safe spoken sentence and a concise explanation in ${locale}. Never include account balances, transaction values, account identifiers, diagnoses, test values, prescriptions, OTPs, PINs, passwords, or other private facts in safeSpokenText. When evidence is missing, classify the environment as uncertain. Do not invent sensor evidence.`,
      responseMimeType: "application/json",
      responseJsonSchema,
      maxOutputTokens: 700,
    },
  });

  const modelDecision = JSON.parse(response.text);

  // Gemini assesses context; these deterministic rules retain final disclosure authority.
  const environment = ruleContext.risk >= 28 && modelDecision.environment === "private"
    ? ruleContext.environment
    : modelDecision.environment;
  const sensitivityRank = { personal: 0, confidential: 1, highly_restricted: 2 };
  const sensitivity = sensitivityRank[modelDecision.sensitivity] >= sensitivityRank[ruleRequest.sensitivity]
    ? modelDecision.sensitivity
    : ruleRequest.sensitivity;
  const domain = ruleRequest.domain !== "general" ? ruleRequest.domain : modelDecision.domain;
  const allowedOutputMode = applyPrivacyPolicy({
    environment,
    sensitivity,
    manualPrivacy: context.manualPrivacy,
  });

  return {
    ...modelDecision,
    environment,
    domain,
    sensitivity,
    risk: ruleContext.risk,
    reasons: [...new Set([...ruleContext.reasons, ...modelDecision.reasonCodes])],
    allowedOutputMode,
    secureData: getSecureData(domain, language),
    source: "gemini",
  };
}
