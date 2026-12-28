// The topics of the website interview.
// "facts" keeps the feedback accurate: the AI checks answers against these points.
// The links come from the list of course materials.

const youtube = (id) => `https://www.youtube.com/watch?v=${id}`;

export const TOPICS = [
  {
    id: "llm",
    name: "How LLMs work",
    video: "How Large Language Models Work",
    url: youtube("5sLYAQS9sWQ"),
    facts:
      "An LLM is trained on very large amounts of text and generates human-like text by predicting the next word (token). It is made of data, architecture (a transformer) and training. It is one kind of foundation model. Fine-tuning adapts it to a specific task with a smaller dataset. It does not look up answers in a database.",
  },
  {
    id: "ai-ml-genai",
    name: "AI, machine learning and generative AI",
    video: "AI, Machine Learning, Deep Learning and Generative AI Explained",
    url: youtube("qYNweeDHiyU"),
    facts:
      "AI is the widest field. Machine learning is a part of AI that learns patterns from data, and is good at predictions and at finding outliers. Deep learning is machine learning with many-layered neural networks. Generative AI creates new content and is built on foundation models. Not all AI is generative: a spam filter classifies.",
  },
  {
    id: "context-window",
    name: "Context windows",
    video: "What is a Context Window? Unlocking LLM Secrets",
    url: youtube("-QVoIxEpFkM"),
    facts:
      "The context window is the model's working memory: the maximum number of tokens it can consider at once. It holds the prompt, replies, system prompt, documents and retrieved text. When a conversation is longer, the oldest parts are lost. Bigger is not always better: it costs more, information in the middle can be missed, and harmful instructions can hide in long text.",
  },
  {
    id: "hallucinations",
    name: "Hallucinations",
    video: "Why Large Language Models Hallucinate",
    url: youtube("cfqtFvWOfg0"),
    facts:
      "A hallucination is output that is false or does not fit the context but often sounds convincing. Causes: poor or missing training data, the generation method, unclear input. Ways to reduce it: clear and specific prompts, lower temperature, examples in the prompt, giving the model reliable sources, and human checks. It can be reduced but not fully removed.",
  },
  {
    id: "rules-vs-agents",
    name: "Probabilistic versus deterministic outcomes",
    video: "AI Agents vs Business Rules: Which Should Make Decisions?",
    url: youtube("i1ZmNUbRGD4"),
    facts:
      "Deterministic means the same input always gives the same output, as with business rules. AI agents are probabilistic because they use LLMs, so the same request can give different answers. Rules suit clear, structured decisions: cheap, fast, testable, easy to audit. Agents suit messy or unusual cases that need judgment. A hybrid is common: rules first, agent for unclear cases, guardrails, and a person for high-value cases.",
  },
  {
    id: "embeddings",
    name: "Embeddings and vector databases",
    video: "What are Word Embeddings?",
    url: youtube("wgfSDrqYMJ4"),
    facts:
      "An embedding is a list of numbers (a vector) that represents the meaning of text. Similar meanings are close together. A vector database stores embeddings and searches by similarity of meaning, not by exact words. Uses: semantic search, recommendations, retrieval for chatbots. It does not replace SQL for exact, structured data such as invoices.",
  },
  {
    id: "rag",
    name: "Retrieval-augmented generation (RAG)",
    video: "What is Retrieval-Augmented Generation?",
    url: youtube("T-D1OfcDW1M"),
    facts:
      "RAG first retrieves relevant content from a content store, adds it to the prompt with the question, and then the LLM writes the answer. It helps with missing sources and out-of-date knowledge. To update it, you update the documents; the model is not retrained. It reduces hallucinations but does not remove them. Poor retrieval gives poor answers.",
  },
  {
    id: "context-engineering",
    name: "Prompt versus context engineering",
    video: "Context Engineering vs. Prompt Engineering",
    url: youtube("vD0E3EUb8-8"),
    facts:
      "Prompt engineering is writing the instruction well, for example with a role, examples, step-by-step reasoning and constraints. Context engineering is wider: it provides everything the model sees, including prompt, documents, memory, state and tools. The prompt is one part of it. It means giving the right information, not as much as possible.",
  },
  {
    id: "mcp",
    name: "MCP and APIs",
    video: "MCP vs API: Simplifying AI Agent Integration with External Data",
    url: youtube("7j1t3UZA1TY"),
    facts:
      "An API is a defined way for one system to ask another for data or a service; it is general purpose and each API is different. MCP (Model Context Protocol) is an open standard made for connecting AI applications to tools and data in one common way, and an agent can discover what a server offers while running. They work together: many MCP servers use an API underneath.",
  },
  {
    id: "agents",
    name: "AI agents",
    video: "What are AI Agents?",
    url: youtube("F8NKVhkZZWI"),
    facts:
      "An AI agent is a system in which an LLM decides the steps to reach a goal. Its three abilities are reasoning, acting with tools, and memory. A fixed program is better for narrow, well-defined problems; an agent suits complex and varied ones. People usually stay in the loop. A simple chatbot is not an agent.",
  },
  {
    id: "workflows",
    name: "AI in business workflows",
    video: "Building AI Agents for Real-World Problems & Workflows",
    url: youtube("4Vg2aVtrX8k"),
    facts:
      "Real work has many systems, rules, approvals and exceptions, so agents that look good in a demo can fail. Reliable agents have a narrow job, follow policies, connect to existing systems, and send risky or unusual cases to a person (human in the loop). Examples: employee onboarding, IT support, invoice processing, customer service routing.",
  },
  {
    id: "reasoning-models",
    name: "Reasoning models",
    video: "What Are Large Reasoning Models?",
    url: youtube("enLbj0igyx4"),
    facts:
      "A reasoning model works through steps before it answers: it plans, tests options and checks. It gives better results on complex, multi-step problems, but costs more and is slower. For simple tasks a normal or smaller model is enough. It can still make mistakes.",
  },
  {
    id: "prompt-injection",
    name: "Prompt injection",
    video: "What Is a Prompt Injection Attack?",
    url: youtube("jrHRe9lSqqA"),
    facts:
      "Prompt injection is text that makes an AI ignore its intended rules. Direct: the attacker types it. Indirect: it hides in a document, email or web page that the AI reads. It works because instructions and input are both text. Defences, used together: a person approves important actions, least privilege, input filtering, clean data, monitoring. No single solution stops it.",
  },
  {
    id: "evaluation",
    name: "Benchmarks and evaluating AI outputs",
    video: "What are Large Language Model Benchmarks?",
    url: youtube("kDY4TodQwbg"),
    facts:
      "A benchmark is a standard test that compares models on the same tasks. A high score does not prove a model fits your own task: benchmarks can miss special cases, models can overfit, and tests become outdated. Test models on real examples and also compare cost, speed and safety. An LLM can also judge outputs, but it can have biases, such as preferring longer answers.",
  },
  {
    id: "explainability",
    name: "Explainable AI",
    video: "What is Explainable AI?",
    url: youtube("jFHPEQi55Ko"),
    facts:
      "Many AI models are a black box: we see input and output but not how the result was reached. Explainable AI helps people understand and trust results, for example by showing the main factors behind a decision. It supports regulation, finding errors, and a person's ability to challenge a decision. Drift means performance gets worse because real data becomes different from the training data.",
  },
  {
    id: "synthetic-data",
    name: "Synthetic data",
    video: "What is Synthetic Data?",
    url: youtube("HIusawrGBN4"),
    facts:
      "Synthetic data is created by a computer to imitate the patterns of real data. It is useful when real data is rare or confidential, such as medical or financial records. It is cheap and can be labelled correctly. Limits: it can miss rare, surprising real events and can copy bias, so models should also be tested on real data.",
  },
  {
    id: "use-cases",
    name: "Selecting business applications",
    video: "Select the right AI use case for your business",
    url: youtube("C1ecR-sIE1A"),
    facts:
      "Start from the business problem, then choose the tool. Generative AI is not right for every problem: a financial forecast usually needs a cheaper statistical or machine learning model. Check needs, capabilities, integration with current systems, and skills. Think about return on investment and total cost of ownership.",
  },
];

export const findTopic = (id) => TOPICS.find((topic) => topic.id === id);

export function pickTopic(usedIds = []) {
  const free = TOPICS.filter((topic) => !usedIds.includes(topic.id));
  return free[Math.floor(Math.random() * free.length)];
}
