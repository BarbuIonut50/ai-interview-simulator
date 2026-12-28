# 07. Embeddings

- Video: [What are Word Embeddings?](https://www.youtube.com/watch?v=wgfSDrqYMJ4) (IBM Technology)
- Full transcript: `video-transcripts/07-embeddings.txt`
- Sections in the video: Applications of embeddings, How embeddings are created, Frequency-based methods, Prediction-based methods, Contextual embeddings

## Key ideas

- An embedding turns a word into a list of numbers (a **vector**). Machine learning needs numbers, not raw text.
- Words with similar meanings get vectors that are close together. "Apple" is near "orange".
- Real embeddings have hundreds of dimensions or more. No person chooses what each dimension means.
- They are learned from a lot of text. The model learns which words appear in similar contexts.
- Two families of methods:
  - **Frequency-based**, such as TF-IDF: gives a high score to words that are common in one document but rare in the others.
  - **Prediction-based**, such as word2vec (Google, 2013). GloVe (Stanford, 2014) uses how often words appear together.
- Older embeddings give each word **one fixed vector**. Transformers use **contextual embeddings**: the vector changes with the sentence. "Bank" gets a different vector for money and for a river.
- Uses: spam detection, finding names in text, search, similar documents, recommendations.

## Common mistakes

- "Embeddings store the definition of a word." No. They store a position that reflects how the word is used.
- "A word always has the same embedding." Only in older methods.

## Question ideas

**Easy: What is an embedding?**
Good answer: a list of numbers that represents the meaning of a word or text; similar meanings are close together.

**Medium: Why does the word "bank" need more than one representation?**
Good answer: it has different meanings; contextual embeddings change with the sentence; one fixed vector would mix the meanings.

**Hard: How could embeddings help customers find products even when they use different words from the catalogue?**
Good answer: the search compares meaning, not exact words; the query and the products become vectors; the closest ones are shown.
