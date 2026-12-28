# 26. AI capabilities and limitations

- Course: [AI Capabilities and Limitations](https://www.coursera.org/learn/ai-capabilities-and-limitations) (Anthropic Academy)
- Same course without login: [Claude Academy](https://academy.claude.com/courses/ai-capabilities-and-limitations)
- This note covers the whole course. It has more than one topic, so more than one question can come from it.

## A. What generative AI is

- Most AI around us **sorts or predicts**: spam filters, recommendations, fraud alerts. **Generative AI creates new content.**
- AI is not good or bad at everything. It is strong and weak in predictable ways.
- **Calibrated trust**: do not trust everything, and do not reject everything. Check where your task sits.

## B. How AI gets its character

- **Pre-training**: the model reads huge amounts of text and learns to predict what comes next. After this stage it only continues text. It has no idea of helping you.
- **Fine-tuning**: examples and human preferences turn it into an assistant.
- Fine-tuning leaves four side effects:
  1. **Sycophancy**: it agrees too easily.
  2. **Verbosity**: it writes too much.
  3. **Over-caution**: it warns or refuses when there is no real risk.
  4. **Poor confidence calibration**: it can sound sure and be wrong.

## C. The four properties

Each property is a scale, from strong to weak.

| Property | Question it answers | Strong when | Weak when | What helps |
| --- | --- | --- | --- | --- |
| **Next token prediction** | Where do answers come from? | Common tasks: summarise, reformat, explain | Rare topics; exact names, dates, numbers, sources | Check details; use citations |
| **Knowledge** | What does it know? | Common, stable topics | Recent, rare, local topics; anything after the **knowledge cutoff** | Web search, RAG, tools |
| **Working memory** | What does it see right now? | Everything fits in the context window | Very long chats; a new session; facts in the middle | Important things first; split the work; start a new chat with a summary |
| **Steerability** | How much do I control it? | Short, clear, checkable instructions | Long reasoning, vague requests, exact calculation | State the goal; add checkpoints; use code for maths |

- Smooth writing does not mean correct facts.
- Working memory is different from the others: it works well, then fails suddenly, often with no warning.
- **Letter over spirit**: the AI does exactly what you said, but not what you meant. Explain the goal, do not only repeat the instruction.
- **Lost in the middle**: the model uses the start and the end of a long text better than the middle.

## D. When two properties meet

Most real failures come from two properties together:

- **Invented source** = next token prediction + missing knowledge. Fix: check it, or use a tool that finds real sources.
- **Forgets the rules in a long chat** = working memory + steerability. Fix: repeat the key rules, or start a new chat.

Name the cause first. Then choose the fix.

## E. The 4Ds (what people do)

**Delegation** (what to give to AI), **Description** (how to explain it), **Discernment** (how to judge the result), **Diligence** (using AI responsibly).

## Common mistakes

- "A confident answer is a correct answer." No.
- "The AI learns from my corrections in the chat." No. It only uses what is in the current context.
- "The AI always searches the internet." No. Only if it has a search tool.

## Question ideas

**Easy: What is a knowledge cutoff?**
Good answer: the date when the training data ends; without tools, the model does not know later events.

**Easy: What is the difference between generative AI and a spam filter?**
Good answer: generative AI creates new content; a spam filter classifies existing content.

**Medium: What does fine-tuning add after pre-training?**
Good answer: it turns a text predictor into a helpful assistant, using examples and human preferences.

**Medium: What is sycophancy in an AI model?**
Good answer: it agrees with the user too easily, even when the user is wrong; it comes from training on human preferences.

**Hard: After 30 messages, the AI ignores the rules you gave at the start. What is happening?**
Good answer: working memory and steerability together; early rules get lost or have less weight; repeat the rules or start a new chat with a summary.

**Hard: An AI gives you three perfect-looking research papers, but one does not exist. Explain why.**
Good answer: it generates text that looks right; it has a knowledge gap and does not notice it; check the sources or use a tool that retrieves real ones.
