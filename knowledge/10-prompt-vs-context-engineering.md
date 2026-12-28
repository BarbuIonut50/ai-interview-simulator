# 10. Prompt versus context engineering

- Video: [Context Engineering vs. Prompt Engineering](https://www.youtube.com/watch?v=vD0E3EUb8-8) (IBM Technology)
- Full transcript: `video-transcripts/10-prompt-versus-context-engineering.txt`
- Sections in the video: Defining prompt and context, Prompt engineering techniques, Context engineering components, Tools and dynamic prompts

## Key ideas

- **Prompt engineering**: writing the instruction well.
- **Context engineering**: building everything the model sees: the prompt, documents, memory and tools. Prompt engineering is one part of it.
- Example: an agent books a hotel in the wrong Paris (Kentucky). A clearer prompt helps. So does giving the agent the calendar and the company travel policy.
- Four prompt techniques:
  1. **Role**: tell the model who it is.
  2. **Few-shot examples**: show two or three examples of what you want.
  3. **Chain of thought**: ask for step-by-step reasoning.
  4. **Constraints**: set limits, such as length or allowed sources.
- Parts of context engineering:
  - **Memory**: short-term (summaries of a long chat) and long-term (saved preferences).
  - **State**: where we are in a process with many steps.
  - **RAG**: only the relevant parts of documents.
  - **Tools**: clear descriptions of what each tool does and when to use it.
- In a real system, most of the final prompt can be added automatically while it runs.
- Short version from the video: prompts give better questions, context gives better systems.

## Common mistakes

- "They are the same thing." No. Context engineering is wider.
- "Context engineering means adding as much text as possible." No. It means giving the right information.

## Question ideas

**Easy: What is prompt engineering?**
Good answer: writing the input to an LLM carefully, with instructions, examples and format, to get a better output.

**Medium: How is context engineering different from prompt engineering?**
Good answer: it covers everything the model sees, including documents, memory, state and tools; the prompt is one part.

**Hard: An AI travel agent keeps booking hotels above the company limit. What would you fix?**
Good answer: give it the travel policy as context (for example through RAG); give it price tools; add a check or approval; not only rewrite the prompt.
