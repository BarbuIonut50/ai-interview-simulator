// Talks to the LLM through an API.
// The website uses the first key it finds in the Vercel settings:
// GEMINI_API_KEY, then GROQ_API_KEY, then OPENROUTER_API_KEY.
// The keys stay on the server. They are never sent to the browser.

const SECONDS_PER_TRY = 25;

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

const FREE_MODELS = [
  "prime-intellect/intellect-4:free",
  "nvidia/nemotron-3.5-super-vl:free",
  "particle-ai/particle-1:free",
];

const SERVICES = [
  {
    keyName: "GEMINI_API_KEY",
    url: () => `https://generativelanguage.googleapis.com/v1beta/models/${setting("GEMINI_MODEL") || "gemini-3.8-flash"}:generateContent`,
    headers: (key) => ({ "x-goog-api-key": key }),
    bodies: ({ system, user, effort }) => [
      {
        system_instruction: { parts: [{ text: system }] },
        contents: [{ role: "user", parts: [{ text: user }] }],
        // The limit also counts the model's thinking, so it is higher than the text needs.
        generationConfig: { maxOutputTokens: 8192, thinkingConfig: { thinkingLevel: effort } },
      },
    ],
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
    bodies: (prompt) => [
      {
        model: setting("GROQ_MODEL") || "openai/gpt-oss-120b",
        messages: chatMessages(prompt),
        max_completion_tokens: 2500,
        reasoning_effort: prompt.effort,
        include_reasoning: false,
      },
    ],
    read: readChat,
  },
  {
    keyName: "OPENROUTER_API_KEY",
    url: () => "https://openrouter.ai/api/v1/chat/completions",
    headers: (key) => ({ Authorization: `Bearer ${key}` }),
    // Free models can be slow or offline. If one does not answer, the next one gets a try.
    bodies: (prompt) =>
      (setting("OPENROUTER_MODEL") ? [setting("OPENROUTER_MODEL")] : FREE_MODELS).map((model) => ({
        model,
        messages: chatMessages(prompt),
        max_tokens: 4000,
        reasoning: { effort: "low", exclude: true },
      })),
    read: readChat,
  },
];

// "stop" means that another model of the same service will not help.
function explainError(status, details, keyName) {
  if (/data policy/i.test(details)) {
    return { stop: true, error: new UserError(500, "OpenRouter blocks the free models. Allow free models in the OpenRouter privacy settings, then try again.") };
  }
  if ([401, 402, 403].includes(status) || /API_KEY_INVALID|API key not valid/i.test(details)) {
    return { stop: true, error: new UserError(500, `The AI service did not accept the API key. Check ${keyName} in the Vercel settings, then deploy again.`) };
  }
  if (status === 429) {
    return { error: new UserError(429, "The AI service is busy or has reached its limit. Wait one minute, then try again. If it still does not work, try again tomorrow.") };
  }
  return { error: new UserError(502, "The AI service had a problem. Wait a moment, then try again.") };
}

// Returns { text } or { error, stop }.
async function tryOnce(service, body) {
  try {
    const response = await fetch(service.url(), {
      method: "POST",
      headers: { "Content-Type": "application/json", ...service.headers(setting(service.keyName)) },
      body: JSON.stringify(body),
      signal: AbortSignal.timeout(SECONDS_PER_TRY * 1000),
    });
    if (!response.ok) {
      const details = (await response.text()).slice(0, 800);
      console.error("AI service error:", body.model ?? "", response.status, details);
      return explainError(response.status, details, service.keyName);
    }
    const { text, cutOff } = service.read(await response.json());
    const answer = text.replace(/<think>[\s\S]*?<\/think>/g, "").trim();
    if (cutOff) return { error: new UserError(502, "The reply was cut off. Try again.") };
    if (!answer) return { error: new UserError(502, "The AI service sent an empty reply. Try again.") };
    return { text: answer };
  } catch (error) {
    console.error("No answer from the AI service:", body.model ?? "", error.message);
    return { error: new UserError(502, "The AI service did not answer in time. Wait a moment, then try again.") };
  }
}

// prompt: { system, user, effort: "low" | "medium" }
export async function askAI(prompt) {
  const service = SERVICES.find(({ keyName }) => setting(keyName));
  if (!service) {
    throw new UserError(500, "The website has no API key yet. Add a key in the Vercel settings, then deploy again.");
  }

  let result;
  for (const body of service.bodies(prompt)) {
    result = await tryOnce(service, body);
    if (result.text) return result.text;
    if (result.stop) break;
  }
  throw result.error;
}
