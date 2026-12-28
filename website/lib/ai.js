// Talks to the LLM.
// The website uses Gemini when GEMINI_API_KEY is set, and Groq when only GROQ_API_KEY is set.
// The keys are secret settings on Vercel. They are never sent to the browser.

export class UserError extends Error {
  constructor(status, message) {
    super(message);
    this.status = status;
  }
}

const setting = (name) => (process.env[name] || "").trim();

function gemini(key, { system, user, effort }) {
  const model = setting("GEMINI_MODEL") || "gemini-3.8-flash";
  return {
    keyName: "GEMINI_API_KEY",
    url: `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(model)}:generateContent`,
    headers: { "x-goog-api-key": key },
    body: {
      system_instruction: { parts: [{ text: system }] },
      contents: [{ role: "user", parts: [{ text: user }] }],
      // The limit also counts the model's thinking, so it is higher than the text needs.
      generationConfig: { maxOutputTokens: 8192, thinkingConfig: { thinkingLevel: effort } },
    },
    read(data) {
      const candidate = data.candidates?.[0];
      const parts = candidate?.content?.parts ?? [];
      return {
        text: parts.filter((part) => !part.thought).map((part) => part.text ?? "").join(""),
        cutOff: candidate?.finishReason === "MAX_TOKENS",
      };
    },
  };
}

function groq(key, { system, user, effort }) {
  return {
    keyName: "GROQ_API_KEY",
    url: "https://api.groq.com/openai/v1/chat/completions",
    headers: { Authorization: `Bearer ${key}` },
    body: {
      model: setting("GROQ_MODEL") || "openai/gpt-oss-120b",
      messages: [
        { role: "system", content: system },
        { role: "user", content: user },
      ],
      max_completion_tokens: 2500,
      reasoning_effort: effort,
      include_reasoning: false,
    },
    read(data) {
      const choice = data.choices?.[0];
      return { text: choice?.message?.content ?? "", cutOff: choice?.finish_reason === "length" };
    },
  };
}

function chooseService(prompt) {
  const geminiKey = setting("GEMINI_API_KEY");
  if (geminiKey) return gemini(geminiKey, prompt);
  const groqKey = setting("GROQ_API_KEY");
  if (groqKey) return groq(groqKey, prompt);
  throw new UserError(500, "The website has no API key yet. Add GEMINI_API_KEY in the Vercel settings, then deploy again.");
}

// prompt: { system, user, effort: "low" | "medium" }
export async function askAI(prompt) {
  const service = chooseService(prompt);

  let response;
  try {
    response = await fetch(service.url, {
      method: "POST",
      headers: { "Content-Type": "application/json", ...service.headers },
      body: JSON.stringify(service.body),
      signal: AbortSignal.timeout(45_000),
    });
  } catch (error) {
    console.error("The AI service could not be reached:", error.message);
    throw new UserError(502, "The AI service did not answer. Wait a moment, then try again.");
  }

  if (!response.ok) {
    const details = (await response.text()).slice(0, 800);
    console.error("AI service error:", response.status, details);
    const badKey = [401, 402, 403].includes(response.status) || /API_KEY_INVALID|API key not valid/i.test(details);
    if (badKey) {
      throw new UserError(500, `The AI service did not accept the API key. Check ${service.keyName} in the Vercel settings, then deploy again.`);
    }
    if (response.status === 429) {
      throw new UserError(429, "The AI service has reached its limit. Wait one minute, then try again. If it still does not work, try again tomorrow.");
    }
    throw new UserError(502, "The AI service had a problem. Wait a moment, then try again.");
  }

  const { text, cutOff } = service.read(await response.json());
  if (cutOff) throw new UserError(502, "The reply was cut off. Try again.");
  if (!text.trim()) throw new UserError(502, "The AI service sent an empty reply. Try again.");
  return text.trim();
}
