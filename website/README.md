# AI interview practice (website version)

A simple website that runs a short job interview about AI.

1. It asks question 1 and waits for your answer.
2. It asks question 2 and waits for your answer.
3. It gives feedback on both answers.

## How it works

| File | What it does |
| --- | --- |
| `public/` | The page you see in the browser |
| `api/interview.js` | Runs on the server: asks the questions and gives the feedback |
| `lib/ai.js` | Sends the request to the LLM through an API |
| `lib/topics.js` | The interview topics, with facts for checking the answers |

The feedback step runs only after two answers.

## Settings

The website needs **one** secret setting on Vercel. Choose one of these:

| Name | Value |
| --- | --- |
| `GEMINI_API_KEY` | A Gemini API key from [Google AI Studio](https://aistudio.google.com/api-keys) |
| `GROQ_API_KEY` | A Groq API key from [console.groq.com/keys](https://console.groq.com/keys) |
| `OPENROUTER_API_KEY` | An OpenRouter API key from [openrouter.ai/settings/keys](https://openrouter.ai/settings/keys) |

If more than one is set, the website uses the first one in this list.

OpenRouter: the free models work only if you allow free models in the [privacy settings](https://openrouter.ai/settings/privacy). Those models may use the text for training.

Google's terms allow only the paid tier of the Gemini API for websites with users in the EEA, Switzerland or the UK.

Never write a key in a file in this folder.

On Vercel, set **Root Directory** to `website`.
