# 09. Retrieval-augmented generation (RAG)

- Video: [What is Retrieval-Augmented Generation?](https://www.youtube.com/watch?v=T-D1OfcDW1M) (IBM Technology)
- Full transcript: `video-transcripts/09-retrieval-augmented-generation.txt`
- Sections in the video: LLM challenges explained, The retrieval advantage, How RAG works, Benefits and future outlook

## Key ideas

- RAG means the system **looks up relevant information first**, then the LLM writes the answer using it.
- It helps with two LLM problems: **no source** and **out-of-date knowledge**.
- The steps:
  1. The user asks a question.
  2. The system searches a content store (the internet, or a private set of documents).
  3. The prompt now has three parts: the instruction, the retrieved content, and the question.
  4. The LLM answers from that content and can show its evidence.
- To update the knowledge, you update the documents. **You do not retrain the model.**
- It lowers the risk of hallucination, because the model does not rely only on its training.
- A good RAG system can say "I don't know" when the documents do not contain the answer.
- Weak point: if the search finds poor content, the answer is poor or missing. Both the search and the writing must be good.

## Common mistakes

- "RAG retrains the model." No. The model stays the same.
- "RAG removes all hallucinations." No. It reduces them.
- Do not test the number of moons in the video's example. That number keeps changing.

## Question ideas

**Easy: What does RAG do?**
Good answer: it retrieves relevant information and gives it to the LLM, so the answer is based on it.

**Medium: Which two problems of LLMs does RAG help with?**
Good answer: missing sources and out-of-date information.

**Hard: Your company's policies change every month. Why choose RAG instead of fine-tuning a chatbot?**
Good answer: just update the documents; no costly retraining; answers can cite the policy; the information stays current.
