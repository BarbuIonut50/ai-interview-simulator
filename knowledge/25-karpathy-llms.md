# 25. Overview of LLMs (Karpathy)

- Video: [Karpathy's video on LLMs](https://www.youtube.com/watch?v=7xTGNNLPyMI) (3.5 hours)
- Full transcript: `video-transcripts/25-overview-of-llms.txt`
- Chapters to review: pretraining data, tokenization, inference, post-training data, hallucinations and tool use, models need tokens to think, jagged intelligence, reinforcement learning, RLHF, grand summary
- This note covers the whole video. More than one question can come from it.

## A. The three stages of training

Karpathy compares training to learning from a school textbook.

| Stage | What happens | Like a student who... | Result |
| --- | --- | --- | --- |
| **1. Pre-training** | The model learns to predict the next token on a huge, filtered set of internet text. Very expensive: months, thousands of computers. | reads the explanations | A **base model** |
| **2. Supervised fine-tuning** | The model trains on example conversations, based on instructions for human labelers. Much shorter. | studies worked examples | An **assistant** |
| **3. Reinforcement learning** | The model tries many solutions. The ones that reach the right answer are reinforced. | does the practice problems | A **reasoning model** |

- A base model continues text, like a very expensive autocomplete. It is not yet an assistant.
- The parameters are like a **compressed, imperfect copy** of the internet. They hold a vague memory, not exact records.
- After training, the parameters are **fixed**. When you chat, the model does not learn. This stage is called **inference**.

## B. How an answer is produced

- Text is cut into **tokens**. The model sees tokens, not letters.
- For each step, the model gives a **probability** to every possible next token. One is picked, added, and the process repeats.
- Because one is picked by chance, the same question can give different answers. The system is **stochastic**.

## C. Why models make strange mistakes

- **Hallucinations**: the training examples answer with confidence, so the model copies that style even when it does not know. Two fixes: train it to say "I don't know", and let it use tools such as web search.
- **Two kinds of memory**: parameters are a vague memory; the context window is **working memory**. Paste the text you want to discuss. It works better than asking the model to remember it.
- **Models need tokens to think**: only a small amount of calculation happens for each token. Step-by-step work gives better results. For maths and counting, ask the model to **use code**.
- **Spelling** is hard, because the model does not see single letters.
- **Jagged intelligence** (Swiss cheese): it can solve very hard problems and still fail a simple one, such as comparing 9.11 and 9.9.

## D. Reinforcement learning and RLHF

- Reinforcement learning works best when the answer can be **checked**, as in maths or code. Reasoning steps appeared by themselves during this training (example: DeepSeek-R1).
- It can go beyond copying people. AlphaGo's "move 37" surprised human experts.
- **RLHF** (reinforcement learning from human feedback) is for tasks with no single right answer, such as jokes or summaries.
  1. People rank several answers.
  2. A **reward model** learns to imitate their ranking.
  3. The LLM trains with the reward model.
- Weak point: the LLM can learn to **trick the reward model**. So RLHF is used only for a limited time.

## E. Practical advice from the video

Use an LLM as a tool, for ideas and first drafts. Check the work. You are responsible for the result.

## Careful

- The video is from early 2025. Do not test model names, rankings, prices or sizes. They change.

## Common mistakes

- "ChatGPT learns from my chat while I use it." The parameters do not change during the chat.
- "A base model is already an assistant." No. It needs post-training.
- "The model reads letters." No. It reads tokens.

## Question ideas

**Easy: What is a base model?**
Good answer: the result of pre-training; it predicts the next token and continues text; it is not yet an assistant.

**Easy: What is a token?**
Good answer: a small piece of text, such as a word or part of a word, that the model works with.

**Medium: Why can the same prompt give two different answers?**
Good answer: the model gives probabilities to possible next tokens and picks one; small differences then grow.

**Medium: How does post-training change a base model?**
Good answer: it trains on example conversations, so the model learns to answer like a helpful assistant.

**Hard: Why should you ask an LLM to use code for a long calculation?**
Good answer: it does only a little calculation per token and can make mistakes; code calculates exactly; the model only writes the program.

**Hard: Why can reinforcement learning improve maths more easily than joke writing?**
Good answer: maths has an answer that can be checked; jokes have no single right answer; they need human ranking or a reward model, which can be tricked.
