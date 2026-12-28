# 19. Prompt injection

- Video: [What Is a Prompt Injection Attack?](https://www.youtube.com/watch?v=jrHRe9lSqqA) (IBM Technology)
- Full transcript: `video-transcripts/19-prompt-injection.txt`
- Sections in the video: What is prompt injection, Prompt injection techniques, Types and consequences, Solutions and defenses

## Key ideas

- **Prompt injection** is text that makes an AI system ignore its intended rules. In one real case, a customer got a car dealer's chatbot to "agree" to sell a car for one dollar.
- OWASP, a security organisation, ranks it as the number one risk for LLMs.
- Why it works: in normal software, instructions and user input are separate. In an LLM, both are text, so the line is unclear.
- Two types:
  - **Direct**: the attacker types the bad instruction.
  - **Indirect**: the bad instruction hides in a document, web page or file that the AI reads. The user may know nothing about it.
- **Jailbreak**: tricking the model past its safety limits, often with a role-play.
- Possible damage: malware, false information, leaked data, or an attacker controlling the system.
- There is no single solution. Use several defences:
  - clean the data
  - **least privilege**: give the system only the access it needs
  - a person approves important actions
  - filter the inputs
  - train with human feedback
  - use tools that check models and API calls

## Beyond the video

- The video says input is used to "train" the system. Normally a prompt does not retrain the model. It changes only the current conversation.

## Common mistakes

- "Only hackers typing in the chat can do it." No. A document can carry it.
- "One good filter solves it." No.

## Question ideas

**Easy: What is a prompt injection?**
Good answer: text that tricks an AI into ignoring its rules and following the attacker's instructions.

**Medium: What is the difference between direct and indirect prompt injection?**
Good answer: direct is typed by the attacker; indirect is hidden in content that the AI reads.

**Hard: An AI assistant reads incoming emails and can send payments. How would you reduce the risk?**
Good answer: a person approves payments; least privilege; filter inputs; treat email text as data and not as instructions; monitor actions.
