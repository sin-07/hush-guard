import "dotenv/config";
import cors from "cors";
import express from "express";
import { getGeminiDecision } from "./gemini.js";
import { fallbackDecision } from "./privacyEngine.js";

const app = express();
const port = Number(process.env.PORT || 8787);

app.disable("x-powered-by");
app.use(cors({ origin: ["http://localhost:5173", "http://127.0.0.1:5173"] }));
app.use(express.json({ limit: "32kb" }));

app.get("/api/status", (_request, response) => {
  response.json({
    ok: true,
    geminiConfigured: Boolean(process.env.GEMINI_API_KEY),
    model: process.env.GEMINI_MODEL || "gemini-3.5-flash",
  });
});

app.post("/api/assistant", async (request, response) => {
  const { message, context = {}, language = "en" } = request.body || {};
  if (typeof message !== "string" || !message.trim() || message.length > 1200) {
    return response.status(400).json({ error: "A message between 1 and 1200 characters is required." });
  }

  const input = { message: message.trim(), context, language: language === "hi" ? "hi" : "en" };
  try {
    const geminiDecision = await getGeminiDecision(input);
    return response.json(geminiDecision || fallbackDecision(input));
  } catch (error) {
    // Do not log prompts or private data. Fail closed to deterministic privacy rules.
    console.error("Gemini assessment unavailable:", error?.message || "Unknown error");
    return response.json({ ...fallbackDecision(input), fallbackReason: "gemini_unavailable" });
  }
});

app.use((error, _request, response, _next) => {
  console.error("Request error:", error?.message || "Unknown error");
  response.status(500).json({ error: "The privacy service is temporarily unavailable." });
});

app.listen(port, () => {
  console.log(`HushGuard API listening on http://localhost:${port}`);
});
