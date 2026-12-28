# AI interview practice (website version)

A simple website that runs a short job interview about AI.

1. It asks question 1 and waits for your answer.
2. It asks question 2 and waits for your answer.
3. It gives feedback on both answers.

## How it works

| File | What it does |
| --- | --- |
| `public/` | The page you see in the browser |
| `api/interview.js` | Runs on the server and talks to the LLM through the Groq API |
| `lib/topics.js` | The interview topics, with facts for checking the answers |

The feedback step runs only after two answers.

## Settings

The website needs one secret setting on Vercel:

| Name | Value |
| --- | --- |
| `GROQ_API_KEY` | An API key from [console.groq.com/keys](https://console.groq.com/keys) |

Never write the key in a file in this folder.

On Vercel, set **Root Directory** to `website`.
