# 20. Benchmarks

- Video: [What are Large Language Model Benchmarks?](https://www.youtube.com/watch?v=kDY4TodQwbg) (IBM Technology)
- Full transcript: `video-transcripts/20-benchmarks.txt`
- Sections in the video: Understanding LLM Benchmarks, Components of a Benchmark, LLM Selection Example, Limitations and Conclusion

## Key ideas

- A benchmark is a **standard test for LLMs**. Every model gets the same tasks, so you can compare them.
- Three steps:
  1. Prepare the sample data: texts, coding problems, maths problems.
  2. Test the model: **zero-shot** (no examples), **few-shot** (a few examples) or fine-tuned.
  3. Score the result with one or more metrics. The final score is often 0 to 100.
- Metrics:
  - **Accuracy**: how many answers are correct.
  - **Recall**: how many of the real positive cases the model finds.
  - **Perplexity**: how well the model predicts text. Lower is better.
- Three limits:
  1. They can miss unusual or very specific situations.
  2. A model can **overfit**: it does well on the test but not on new data.
  3. They get old. When models reach the top score, a new test is needed.

## Common mistakes

- "The model with the highest score is the best for my company." Not always. The test may not look like your task.
- "One metric is enough." Usually no.

## Question ideas

**Easy: What is an LLM benchmark?**
Good answer: a standard test that measures and compares models on the same tasks.

**Medium: What is one limit of benchmarks?**
Good answer: any one of: misses special cases, overfitting, becomes too easy over time.

**Hard: Model A scores 90 and Model B scores 85 on a public benchmark. Would you choose A for customer emails?**
Good answer: not only from that score; test both on real examples of our emails; also compare cost, speed and safety.
