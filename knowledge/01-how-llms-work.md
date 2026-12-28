# 01. How LLMs work

- Video: [How Large Language Models Work](https://www.youtube.com/watch?v=5sLYAQS9sWQ) (IBM Technology)
- Full transcript: `video-transcripts/01-how-llms-work.txt`
- Sections in the video: Foundation models (0:36), How LLMs work (2:25), Business applications (4:20)

## Key ideas

- An LLM (large language model) produces text that reads as if a person wrote it. GPT is one example.
- An LLM is one kind of **foundation model**: a big model trained first on general data, then adapted to many jobs. LLMs are the kind that works on text and code.
- "Large" means two things: a lot of training text, and a lot of parameters.
- A **parameter** is a number inside the model that changes while it learns. GPT-3 has 175 billion.
- Three parts make an LLM: **data + architecture + training**.
  - Data: books, articles, conversations, code.
  - Architecture: a neural network. For GPT, it is a transformer.
  - Training: guess the next word, measure the error, adjust the parameters, repeat many times.
- **Fine-tuning** is extra training on a smaller, specific dataset. It makes a general model better at one job.
- Business uses: customer service chatbots, writing content, helping write and check code.

## Common mistakes

- "An LLM looks up answers in a database." No. It predicts the next word from patterns it learned.
- "LLM and foundation model mean the same." No. An LLM is one type of foundation model.
- "Fine-tuning means building a new model from zero." No. It starts from a model that is already trained.

## Question ideas

**Easy: What is a large language model?**
Good answer: a model trained on very large amounts of text; it generates human-like text; it works by predicting the next word.

**Medium: What three parts make up an LLM?**
Good answer: data (what it learns from), architecture (the transformer network), training (adjusting parameters to predict better).

**Hard: A bank wants an LLM that understands its own products. Why could fine-tuning help?**
Good answer: the general model knows language but not the bank's specifics; a smaller, specific dataset makes it more accurate for that task; no need to train from zero.
