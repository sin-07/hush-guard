# HushGuard

HushGuard is a desktop-first hackathon prototype for context-aware privacy in voice interactions. It asks for microphone and coarse-location permissions, combines those signals with a selectable demo environment, uses Gemini to assess context and request sensitivity, and applies deterministic rules before speaking sensitive banking or healthcare results.

## What the prototype demonstrates

- English and Hindi UI, speech input, and speech output
- Real browser microphone and geolocation permission prompts
- Local-only ambient volume visualization; raw microphone audio is not uploaded
- Public cab, café, clinic waiting room, and home scenarios
- Gemini structured-output assessment through the server
- Banking and healthcare mock data kept separate from spoken responses
- Secure on-screen reveal, manual privacy mode, and privacy-decision explanations
- Fail-closed rules fallback if Gemini is not configured or unavailable

## Run locally

Requirements: Node.js 20 or newer and a Gemini API key.

1. Install dependencies:

   ```bash
   npm install
   ```

2. Copy `.env.example` to `.env` and set `GEMINI_API_KEY`:

   ```env
   GEMINI_API_KEY=your_key_here
   GEMINI_MODEL=gemini-3.5-flash
   PORT=8787
   ```

3. Start the Vite client and Express server:

   ```bash
   npm run dev
   ```

4. Open `http://localhost:5173` in Chrome or Edge. Browser speech recognition support varies; typed interaction always works.

The Gemini key is read only by the Express server. Do not use a `VITE_` prefix for it.

## Demo script

1. Accept microphone and location access. If location is unavailable on localhost, continue in limited mode.
2. Keep **Public cab** selected and ask, “What is my bank balance?”
3. Notice that the spoken response contains no balance, while the on-screen data stays masked.
4. Reveal the secure card, then open **Why this mode?** in the signal console.
5. Switch to Hindi and ask, “मेरी नवीनतम जांच रिपोर्ट पढ़ें”.
6. Switch to **Home** to demonstrate a private context.
7. Turn on **Privacy now** to force silent secure delivery regardless of context.

## Privacy architecture

The browser sends only a sanitized context summary: selected scenario, categorical noise level, nearby-people category, and whether permissions were granted. Gemini returns a structured assessment and privacy-safe sentence. A deterministic server policy then chooses the final output mode. Sensitive mock values are inserted only into the protected visual payload and are never given to the model.

This is a prototype, not a production banking or medical system. The secure reveal button simulates user verification and the environment selector supplies synthetic context annotations for a repeatable demo.
