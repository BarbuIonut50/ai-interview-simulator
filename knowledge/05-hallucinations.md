# 05. Hallucinations

- Video: [Why Large Language Models Hallucinate](https://www.youtube.com/watch?v=cfqtFvWOfg0) (IBM Technology)
- Full transcript: `video-transcripts/05-hallucinations.txt`
- Sections in the video: Defining hallucination types, Examples of contradictions, Causes of hallucinations, Mitigation strategies

## Key ideas

- A hallucination is LLM output that does not match the facts or the context. It can sound very convincing.
- Four types:
  1. **Sentence contradiction**: one sentence disagrees with an earlier one.
  2. **Prompt contradiction**: the output goes against what you asked for.
  3. **Factual error**: a wrong fact.
  4. **Irrelevant or nonsense information**: it does not belong in the answer.
- Three common causes:
  1. **Data quality**: training text has errors, bias or gaps. The model cannot check what is true.
  2. **Generation method**: the way the next word is chosen trades accuracy against variety.
  3. **Input context**: the prompt is unclear, contradictory or missing information.
- Three ways to reduce them:
  1. Write **clear, specific prompts**.
  2. Lower the **temperature**. Low temperature gives focused answers. High temperature gives more creative answers and more risk.
  3. **Multi-shot prompting**: give several examples of the answer you want.
- You can reduce hallucinations. You cannot be sure to remove them all.

## Common mistakes

- "The model is lying." No. It has no intention. It produces likely text.
- "If it sounds confident, it is true." No.
- "Temperature 0 removes all hallucinations." No. It lowers randomness. The model can still be wrong.

## Question ideas

**Easy: What is a hallucination in an LLM?**
Good answer: output that is false or does not fit the context, but often sounds plausible.

**Medium: What are two reasons why LLMs hallucinate?**
Good answer: any two of: poor or missing training data, the generation method, unclear input context.

**Hard: Your team uses an LLM to draft customer emails and some contain wrong facts. What would you change?**
Good answer: give clearer prompts with the needed facts; lower the temperature; add examples; have a person check facts before sending.
