# 12. MCP and APIs

- Video: [MCP vs API: Simplifying AI Agent Integration with External Data](https://www.youtube.com/watch?v=7j1t3UZA1TY) (IBM Technology)
- Full transcript: `video-transcripts/12-mcp-and-apis.txt`
- Sections in the video: Understanding MCP structure, Capabilities and primitives, API overview, Similarities of MCP and APIs, Key differences, Integrating MCP and APIs

## Key ideas

- **API** (application programming interface): rules that let one system ask another for data or services. It is general purpose. REST APIs use GET, POST, PUT and DELETE.
- **MCP** (Model Context Protocol): an open standard from Anthropic, late 2024. It connects AI applications to data and tools in one common way.
- Picture: MCP is like a USB-C port. One type of plug works for many devices.
- MCP parts: a **host** (the AI application) runs **clients**, and each client connects to a **server**.
- An MCP server can offer three things: **tools** (actions), **resources** (read-only data) and **prompt templates**.
- What they share: both are client-server, and both hide the technical details.
- Main differences:

| | MCP | API |
| --- | --- | --- |
| Made for | AI applications | Any software |
| Finding functions | The AI can ask the server what it offers, while running | A developer usually reads the documentation |
| Interface | The same for every server | Different for each API |

- They work together. Many MCP servers are a layer on top of an existing API.

## Common mistakes

- "MCP replaces APIs." No. It often uses them.
- "MCP is an AI model." No. It is a protocol, a set of rules for connecting.

## Question ideas

**Easy: What is an API?**
Good answer: a defined way for one system to ask another for data or a service.

**Medium: What is one important difference between MCP and a normal API?**
Good answer: MCP is made for AI and lets the agent discover functions while running; or it is the same interface for every server.

**Hard: Your company wants one AI agent to use five different systems. Why might MCP help?**
Good answer: one standard interface instead of five custom connections; the agent can discover new functions; less code to maintain; existing APIs can stay underneath.
