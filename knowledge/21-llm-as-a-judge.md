# 21. Evaluating AI outputs

- Video: [LLM as a Judge: Scaling AI Evaluation Strategies](https://www.youtube.com/watch?v=trfUBIDeI1Y) (IBM Technology)
- Full transcript: `video-transcripts/21-evaluating-ai-outputs.txt`
- Sections in the video: Evaluation strategies, Strategy selection analysis, Benefits of AI evaluation, Drawbacks and biases

## Key ideas

- **LLM as a judge**: one LLM evaluates the outputs of an LLM. It is useful when there are too many outputs to check by hand.
- Two methods:
  - **Direct assessment**: judge each output with a **rubric** (a list of criteria). Example: is this summary clear, yes or no?
  - **Pairwise comparison**: which is better, A or B? Good for subjective tasks. With many outputs, you can build a ranking.
- Benefits: **scale** (thousands of outputs), **flexibility** (easy to change the criteria), **nuance** (can judge things like "does it sound natural?", even with no reference answer).
- Three biases:
  - **Position**: prefers an option because of its place, for example always A.
  - **Verbosity**: prefers longer answers.
  - **Self-enhancement**: prefers text it wrote itself.
- One check: swap A and B. If the choice changes, there is position bias.

## Common mistakes

- "An AI judge is neutral." No. It has biases.
- "Bias means it is useless." No. It means you must check it.

## Question ideas

**Easy: What does "LLM as a judge" mean?**
Good answer: using an LLM to evaluate the outputs of AI models.

**Medium: What is the difference between direct assessment and pairwise comparison?**
Good answer: direct uses a rubric for each output alone; pairwise asks which of two outputs is better.

**Hard: Your AI judge always prefers the longest answer. What is the problem, and how would you react?**
Good answer: verbosity bias; add conciseness to the rubric; compare with human ratings; test answers of similar length.
