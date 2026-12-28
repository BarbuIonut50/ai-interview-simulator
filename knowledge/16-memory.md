# 16. Memory

- Video: [The Four Types of Memory Every AI Agent Needs](https://www.youtube.com/watch?v=BacJ6sEhqMo) (IBM Technology)
- Full transcript: `video-transcripts/16-memory.txt`
- Sections in the video: The Koala framework, Working memory, Semantic memory, Procedural memory, Episodic memory, Choosing the right memory

## Key ideas

The four types come from a framework called CoALA (Princeton).

| Type | What it holds | Example |
| --- | --- | --- |
| **Working** | What the agent sees now (the context window) | The current chat |
| **Semantic** | Facts and rules | A project file with company rules |
| **Procedural** | How to do things | Agent skills (`SKILL.md`) |
| **Episodic** | What happened before | "Last time, the problem was in the login part" |

- Working memory is fast but limited. It is lost when the session ends.
- Semantic memory can be a vector database, but often it is a simple markdown file.
- Good episodic memory saves short lessons, not every full conversation.
- Episodic memory is the hardest. The system must decide what to keep and what to forget.
- Not every agent needs all four:
  - Thermostat or simple routing bot: working memory only.
  - Password-reset agent: working and procedural.
  - Coding agent: all four.

## Common mistakes

- "The model remembers every past chat automatically." No. Something must save it and load it again.
- "Semantic and episodic are the same." No. Semantic is facts. Episodic is experiences.

## Question ideas

**Easy: What is working memory in an AI agent?**
Good answer: the context window, what the agent can see right now; it is limited and temporary.

**Medium: What is the difference between semantic and episodic memory?**
Good answer: semantic holds facts and rules; episodic holds past events and what was learned from them.

**Hard: Which types of memory does a customer support agent need if it must remember earlier problems of each customer?**
Good answer: working for the current chat, episodic for past cases, procedural for the support steps, semantic for product facts; also decide what to delete.
