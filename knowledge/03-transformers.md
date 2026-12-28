# 03. Transformers

- Video: [What are Transformers?](https://www.youtube.com/watch?v=ZXiruGOCn9s) (IBM Technology)
- Full transcript: `video-transcripts/03-transformers.txt`
- Sections in the video: How Transformers Work, Sequence to Sequence Learning, Attention Mechanisms, Applications and Future

## Key ideas

- A transformer is a deep learning model that turns one sequence into another. Example: an English sentence into a French one.
- The original design has two parts:
  - **Encoder**: reads the input and works out which parts relate to each other.
  - **Decoder**: uses that information to produce the output, step by step.
- Translation is more than swapping words one by one. Word order and expressions change between languages.
- **Attention** is the key idea. The model looks at how each word relates to the others, so it gets the context.
- Older models (RNNs, recurrent neural networks) read words in order, one after another. Transformers can process them **in parallel**. This makes training much faster.
- Training has two stages: pre-training on a lot of unlabelled data, then fine-tuning with supervised training. The video calls this semi-supervised learning.
- Uses: translation, summaries, writing text, playing chess, processing images.

## Beyond the video

- GPT models use only the decoder part. The video does not say this.
- Many people call the pre-training stage "self-supervised". Accept both words.

## Common mistakes

- "Transformers read one word at a time, in order." No. That is how RNNs work.
- "Transformers are only for language." No. They also work on images and other data.
- "Attention means the model is conscious or focused like a person." No. It is a calculation of how relevant each word is to the others.

## Question ideas

**Easy: What does a transformer model do?**
Good answer: it takes one sequence, such as a sentence, and produces another; it is the design behind GPT (the T stands for transformer).

**Medium: What is the attention mechanism?**
Good answer: it works out how relevant each word is to the others; this gives context, wherever the word is in the sentence.

**Hard: Why did transformers replace older models such as RNNs for language?**
Good answer: RNNs go in order, so they are slow to train; transformers work in parallel; attention captures context across the whole input.
