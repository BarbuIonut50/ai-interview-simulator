# 17. Reasoning models

- Video: [What Are Large Reasoning Models?](https://www.youtube.com/watch?v=enLbj0igyx4) (IBM Technology)
- Full transcript: `video-transcripts/17-reasoning-models.txt`
- Sections in the video: LLMs vs LRMs, Training Reasoning Models, Inference Time Behavior, Pros and Cons of LRMs

## Key ideas

- A **large reasoning model (LRM)** works through a problem before it answers. It plans, tests ideas and checks its work.
- It still predicts tokens like an LLM. The difference is the extra thinking steps, called **chain of thought**.
- How it is built:
  1. Start from an LLM that is already pre-trained.
  2. Fine-tune it on logic, maths and coding problems with worked-out steps.
  3. **Reinforcement learning**: reward good steps. The rewards come from people or from other models.
  4. Sometimes **distillation**: a strong "teacher" model creates examples for a smaller one.
- **Inference time** is when the model answers you. More thinking there usually gives better accuracy, but costs more and takes longer.
- Good for: problems with many steps, planning, debugging, complex decisions. It also needs less prompt engineering.
- Not needed for: simple tasks such as a social media post. A normal or smaller model is cheaper and faster.

## Common mistakes

- "A reasoning model is always the best choice." No. For simple tasks it wastes time and money.
- "It thinks like a person, so it cannot be wrong." No. It still predicts, and it can still make mistakes.

## Question ideas

**Easy: What does a reasoning model do before it answers?**
Good answer: it works through steps: plans, tries options and checks.

**Medium: What is the trade-off of using a reasoning model?**
Good answer: better accuracy on hard problems, but higher cost and slower answers.

**Hard: Your team writes short product descriptions and also analyses complex contracts. Which type of model would you use for each?**
Good answer: a normal or smaller model for descriptions; a reasoning model for the contracts, where many steps matter and the cost is worth it.
