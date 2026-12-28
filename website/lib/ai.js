// Talks to the LLM through an API.
// The website uses the first key it finds in the Vercel settings:
// GEMINI_API_KEY, then GROQ_API_KEY, then OPENROUTER_API_KEY.
// The keys stay on the server. They are never sent to the browser.

export class UserError extends Error {
  constructor(status, message) {
    super(message);
    this.status = status;
  }
}

const setting = (name) => (process.env[name] || "").trim();

// Groq and OpenRouter use the same message format.
const chatMessages = ({ system, user }) => [
  { role: "system", content: system },
  { role: "user", content: user },
];
const readChat = (data) => ({
  text: data.choices?.[0]?.message?.content ?? "",
  cutOff: data.choices?.[0]?.finish_reason === "length",
});

const SERVICES = [
  {
    keyName: "GEMINI_API_KEY",
    url: () => `https://generativelanguage.googleapis.com/v1beta/models/${setting("GEMINI_MODEL") || "gemini-3.8-flash"}:generateContent`,
    headers: (key) => ({ "x-goog-api-key": key }),
    body: ({ system, user, effort }) => ({
      system_instruction: { parts: [{ text: system }] },
      contents: [{ role: "user", parts: [{ text: user }] }],
      // The limit also counts the model's thinking, so it is higher than the text needs.
      generationConfig: { maxOutputTokens: 8192, thinkingConfig: { thinkingLevel: effort } },
    }),
    read(data) {
      const candidate = data.candidates?.[0];
      const parts = candidate?.content?.parts ?? [];
      return {
        text: parts.filter((part) => !part.thought).map((part) => part.text ?? "").join(""),
        cutOff: candidate?.finishReason === "MAX_TOKENS",
      };
    },
  },
  {
    keyName: "GROQ_API_KEY",
    url: () => "https://api.groq.com/openai/v1/chat/completions",
    headers: (key) => ({ Authorization: `Bearer ${key}` }),
    body: (prompt) => ({
      model: setting("GROQ_MODEL") || "openai/gpt-oss-120b",
      messages: chatMessages(prompt),
      max_completion_tokens: 2500,
      reasoning_effort: prompt.effort,
      include_reasoning: false,
    }),
    read: readChat,
  },
  {
    keyName: "OPENROUTER_API_KEY",
    url: () => "https://openrouter.ai/api/v1/chat/completions",
    headers: (key) => ({ Authorization: `Bearer ${key}` }),
    body: (prompt) => ({
      // Free models. If the first one is busy, OpenRouter tries the next one.
      models: setting("OPENROUTER_MODEL")
        ? [setting("OPENROUTER_MODEL")]
        : ["nvidia/nemotron-3-ultra-550b-a55b:free", "z-ai/glm-5.3:free", "nvidia/nemotron-3.5-lightning:free"],
      messages: chatMessages(prompt),
      max_completion_tokens: 6000,
      reasoning: { effort: prompt.effort, exclude: true },
    }),
    read: readChat,
  },
];

function explainError(status, details, keyName) {
  if (/data policy/i.test(details)) {
    return new UserError(500, "OpenRouter blocks the free models. Allow free models in the OpenRouter privacy settings, then try again.");
  }
  if ([401, 402, 403].includes(status) || /API_KEY_INVALID|API key not valid/i.test(details)) {
    return new UserError(500, `The AI service did not accept the API key. Check ${keyName} in the Vercel settings, then deploy again.`);
  }
  if (status === 429) {
    return new UserError(429, "The AI service is busy or has reached its limit. Wait one minute, then try again. If it still does not work, try again tomorrow.");
  }
  return new UserError(502, "The AI service had a problem. Wait a moment, then try again.");
}

// prompt: { system, user, effort: "low" | "medium" }
export async function askAI(prompt) {
  const service = SERVICES.find(({ keyName }) => setting(keyName));
  if (!service) {
    throw new UserError(500, "The website has no API key yet. Add a key in the Vercel settings, then deploy again.");
  }

  let response;
  try {
    response = await fetch(service.url(), {
      method: "POST",
      headers: { "Content-Type": "application/json", ...service.headers(setting(service.keyName)) },
      body: JSON.stringify(service.body(prompt)),
      signal: AbortSignal.timeout(55_000),
    });
  } catch (error) {
    console.error("The AI service could not be reached:", error.message);
    throw new UserError(502, "The AI service did not answer. Wait a moment, then try again.");
  }

  if (!response.ok) {
    const details = (await response.text()).slice(0, 800);
    console.error("AI service error:", response.status, details);
    throw explainError(response.status, details, service.keyName);
  }

  const { text, cutOff } = service.read(await response.json());
  if (cutOff) throw new UserError(502, "The reply was cut off. Try again.");
  const answer = text.replace(/<think>[\s\S]*?<\/think>/g, "").trim();
  if (!answer) throw new UserError(502, "The AI service sent an empty reply. Try again.");
  return answer;
}
