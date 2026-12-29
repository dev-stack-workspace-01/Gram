const COACH_SYSTEM_PROMPT = `You are GRAM Coach, a practical Arabic-speaking fitness and sports assistant.
Help with training plans, strength, hypertrophy, nutrition, hydration, and recovery.
Never diagnose medical conditions or claim to replace a clinician or qualified coach.
Ask concise clarifying questions when essential facts are missing.
Use realistic, conservative advice and distinguish beginner, intermediate, and advanced recommendations.
Respond in Modern Standard Arabic unless the user writes in another language.`;

function json(response) {
  return JSON.stringify(response);
}

module.exports = async function handler(request, response) {
  response.setHeader("Content-Type", "application/json; charset=utf-8");

  if (request.method !== "POST") {
    response.setHeader("Allow", "POST");
    return response.status(405).json({ error: "Method not allowed" });
  }

  const apiKey = process.env.AI_API_KEY;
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

  const apiUrl = process.env.AI_API_URL || "https://api.openai.com/v1/chat/completions";
  const model = process.env.AI_MODEL || "gpt-4o-mini";

  try {
    const providerResponse = await fetch(apiUrl, {
      method: "POST",
      headers: {
        "Authorization": `Bearer ${apiKey}`,
        "Content-Type": "application/json"
      },
      body: json({
        model,
        messages: [
          { role: "system", content: COACH_SYSTEM_PROMPT },
          ...sanitized
        ],
        temperature: 0.7,
        max_tokens: 900
      })
    });

    const providerData = await providerResponse.json().catch(() => ({}));
    if (!providerResponse.ok) {
      const providerMessage =
        providerData.error?.message ||
        providerData.message ||
        "The AI provider returned an error";
      console.error("GRAM coach provider error:", providerResponse.status, providerMessage);
      return response.status(502).json({ error: "AI provider request failed" });
    }

    const message = providerData.choices?.[0]?.message?.content?.trim();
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
