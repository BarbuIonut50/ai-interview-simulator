# 06. Probabilistic versus deterministic outcomes

- Video: [AI Agents vs Business Rules: Which Should Make Decisions?](https://www.youtube.com/watch?v=i1ZmNUbRGD4) (IBM Technology)
- Full transcript: `video-transcripts/06-probabilistic-versus-deterministic-outcomes.txt`
- Sections in the video: Rules vs. Agents, Deterministic vs. Probabilistic, Choosing the right method, Building hybrid systems

## Key ideas

- **Deterministic**: the same input always gives the same output. Business rules work this way. Example: if the order is under 30 days old and not a final sale, approve the refund.
- **Probabilistic**: the output is picked from several likely answers. AI agents work this way, because they use LLMs. The same request can give different answers.
- Use **business rules** when the logic is clear in advance and the data is structured: refund policy, loan eligibility, insurance price levels. They are cheap, fast, easy to test and easy to audit.
- Use an **AI agent** when the case is messy, unusual or needs judgment: free text, photos, a situation nobody planned for.
- Often the best answer is **hybrid**:
  1. The rules engine checks first and decides the clear cases.
  2. Unclear cases go to the AI agent.
  3. Fixed **guardrails** check the agent's recommendation.
  4. High-value cases go to a person (**human in the loop**).

## Common mistakes

- "AI agents have replaced business rules." No. Both have a place.
- "Probabilistic means random or useless." No. It means the most likely answer is usually chosen, but not every time.
- "Put the agent first, it is smarter." Usually no. Rules are cheaper, faster and predictable.

## Question ideas

**Easy: What does deterministic mean?**
Good answer: the same input always gives the same output; business rules are an example.

**Medium: Why can an AI agent give two different answers to the same request?**
Good answer: it uses an LLM; the LLM chooses from a range of likely outputs, so it is probabilistic.

**Hard: How would you design a refund process that uses both rules and AI?**
Good answer: rules first for clear cases; agent for unclear cases; guardrails on the agent; a person for high amounts.
