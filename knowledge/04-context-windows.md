# 04. Context windows

- Video: [What is a Context Window? Unlocking LLM Secrets](https://www.youtube.com/watch?v=-QVoIxEpFkM) (IBM Technology)
- Full transcript: `video-transcripts/04-context-windows.txt`
- Sections in the video: Understanding context windows, Tokenization and context size, What fills a context window, Challenges of long context

## Key ideas

- The context window is the model's **working memory**. It is the maximum amount of text the model can consider at one time.
- If a conversation is longer than the window, the model loses the oldest parts. It then guesses, and this can cause hallucinations.
- It is measured in **tokens**. A token can be a character, part of a word, a whole word, or a short phrase.
- A **tokenizer** cuts text into tokens. Different tokenizers cut differently. The video's rule of thumb: about 1.5 tokens per English word, so 100 words is about 150 tokens.
- Many things share the window: your messages, the model's replies, the **system prompt** (hidden instructions), attached documents, code, and text added by RAG.
- A bigger window is not always better:
  - **Cost**: twice the tokens needs about four times the computing power.
  - **Quality**: models use information at the start and the end best. They can miss information in the middle.
  - **Safety**: harmful instructions can hide in a long text (jailbreaking).

## Beyond the video

- Other sources often say about 1.3 tokens per English word. Accept any answer near 1.3 to 1.5.
- Window sizes change fast. Do not test exact sizes of current models.

## Common mistakes

- "The context window is everything the model learned in training." No. It is only what the model can see right now.
- "One token is always one word." No.
- "A bigger window always gives better answers." No. See cost, quality and safety.

## Question ideas

**Easy: What is a context window?**
Good answer: the model's working memory; the maximum text it can use at once; measured in tokens.

**Medium: What happens when a conversation is longer than the context window?**
Good answer: the oldest parts are no longer visible; the model has to guess; the risk of hallucination goes up.

**Hard: A colleague wants to paste 300 pages into the chatbot for every question. What problems could that cause?**
Good answer: higher cost and slower answers; important facts in the middle can be missed; a larger space for hidden harmful instructions; better to give only the relevant parts.
