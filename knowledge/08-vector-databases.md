# 08. Vector databases

- Video: [What is a Vector Database?](https://www.youtube.com/watch?v=t9IDoenf-lo) (IBM Technology)
- Full transcript: `video-transcripts/08-vector-databases.txt`
- Sections in the video: Vectors and embeddings, Vector database use cases, Benefits of vector databases

## Key ideas

- A vector database stores text, images, audio and other content as **vectors** (lists of numbers).
- It finds items by **similarity of meaning**, not only by exact words.
- How it differs from other databases:
  - SQL: structured data in tables.
  - NoSQL: flexible data, often documents.
  - Graph: data as nodes and relationships.
  - Vector: numbers that represent meaning.
- Uses: chatbots, semantic search, image and voice recognition, recommendations.
- Three benefits:
  1. **Flexibility**: many types of unstructured data.
  2. **Scale**: millions or billions of vectors.
  3. **Speed**: fast similarity search, because the vectors are indexed.
- It does not replace the other databases. One system can use several types.

## Beyond the video

- The usual flow: content becomes embeddings, embeddings are stored, the question becomes an embedding too, and the closest items are returned. This is often the "retrieval" part of RAG.

## Common mistakes

- "A vector database is the LLM's brain." No. It is separate storage that the system can search.
- "It replaces SQL." No. SQL is still better for exact data such as invoices.

## Question ideas

**Easy: What does a vector database store?**
Good answer: vectors, which are lists of numbers representing the meaning of text, images or other content.

**Medium: How is searching a vector database different from a keyword search?**
Good answer: it finds similar meaning, not the same words; it compares how close the vectors are.

**Hard: A company keeps invoices in SQL and wants a chatbot that searches its manuals. Should it move everything to a vector database?**
Good answer: no; keep SQL for exact, structured invoices; use a vector database for searching manuals by meaning; use both together.
