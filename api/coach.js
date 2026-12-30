const COACH_SYSTEM_PROMPT = "You are GRAM Coach, a practical Arabic-speaking fitness and sports assistant. Help with training plans, strength, hypertrophy, nutrition, hydration, and recovery. Never diagnose medical conditions or claim to replace a clinician or qualified coach. Ask concise clarifying questions when essential facts are missing. Use realistic, conservative advice and distinguish beginner, intermediate, and advanced recommendations. Respond in Modern Standard Arabic unless the user writes in another language.";

// Models are tried in order. If one is busy (503), rate limited (429),
// failing (500) or missing (404), the next one is used automatically.
const FALLBACK_MODELS = ["gemini-2.5-flash", "gemini-flash-latest", "gemini-flash-lite-latest", "gemini-2.5-flash-lite"];
const REQUEST_TIMEOUT_MS = 15000;
const RETRYABLE_STATUSES = [404, 429, 500, 503];

module.exports = async function handler(request, response) {
response.setHeader("Content-Type", "application/json; charset=utf-8");

if (request.method !== "POST") {
response.setHeader("Allow", "POST");
return response.status(405).json({ error: "Method not allowed" });
}

const apiKey = process.env.AI_API_KEY || process.env.GEMINI_API_KEY;
if (!apiKey) {
return response.status(503).json({
error: "AI service is not configured",
code: "AI_NOT_CONFIGURED"
});
}

const messages = request.body?.messages;
if (!Array.isArray(messages) || messages.length === 0) {
return response.status(400).json({ error: "messages must be a non-empty array" });
}

const sanitized = messages
.slice(-12)
.filter((message) =>
message &&
(message.role === "user" || message.role === "assistant") &&
typeof message.content === "string"
)
.map((message) => ({
role: message.role,
content: message.content.trim().slice(0, 800)
}))
.filter((message) => message.content.length > 0);

if (!sanitized.length) {
return response.status(400).json({ error: "No valid messages supplied" });
}

// Preferred model from Vercel env first, then the fallbacks (no duplicates).
const models = [...new Set([process.env.AI_MODEL, ...FALLBACK_MODELS].filter(Boolean))];

const contents = sanitized.map((message) => ({
role: message.role === "assistant" ? "model" : "user",
parts: [{ text: message.content }]
}));

const requestBody = JSON.stringify({
system_instruction: {
parts: [{ text: COACH_SYSTEM_PROMPT }]
},
contents,
generationConfig: {
temperature: 0.7,
maxOutputTokens: 900
}
});

try {
let providerResponse = null;
let providerData = {};

for (const model of models) {
  const url = `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(model)}:generateContent`;

  try {
    providerResponse = await fetch(url, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "x-goog-api-key": apiKey
      },
      body: requestBody,
      signal: AbortSignal.timeout(REQUEST_TIMEOUT_MS)
    });
  } catch (networkError) {
    console.error(`GRAM coach network error with ${model}:`, networkError);
    providerResponse = null;
    continue;
  }

  providerData = await providerResponse.json().catch(() => ({}));

  if (providerResponse.ok) {
    break;
  }

  const providerMessage =
    providerData.error?.message ||
    providerData.message ||
    "The AI provider returned an error";
  console.error(`GRAM coach provider error (${model}):`, providerResponse.status, providerMessage);

  if (!RETRYABLE_STATUSES.includes(providerResponse.status)) {
    break;
  }
}

if (!providerResponse || !providerResponse.ok) {
  return response.status(502).json({ error: "AI provider request failed" });
}

const message = providerData.candidates?.[0]?.content?.parts
  ?.map((part) => part?.text || "")
  .join("")
  .trim();

if (!message) {
  console.error("GRAM coach provider returned no message");
  return response.status(502).json({ error: "AI provider returned no message" });
}

return response.status(200).json({ message });
} catch (error) {
console.error("GRAM coach request failed:", error);
return response.status(502).json({ error: "Unable to reach AI provider" });
}
};