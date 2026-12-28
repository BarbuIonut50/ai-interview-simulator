# 22. Explainability

- Video: [What is Explainable AI?](https://www.youtube.com/watch?v=jFHPEQi55Ko) (IBM Technology)
- Full transcript: `video-transcripts/22-explainability.txt`
- Sections in the video: The problem of black box AI, Introducing explainable AI, Methods for implementing XAI, Decision understanding, Troubleshooting and improving, Industry use cases and benefits

## Key ideas

- Many AI models are a **black box**. Even the people who built them cannot say exactly why they gave one result.
- **Explainable AI (XAI)** is a set of methods that help people understand and trust results.
- Three parts:
  1. **Prediction accuracy**: check how right the model is, and explain single predictions. Technique: LIME.
  2. **Traceability**: follow how parts of the network led to the result. Technique: DeepLIFT.
  3. **Decision understanding**: help people understand, for example with a dashboard that shows the main reasons.
- A useful explanation also shows **what would need to change** to get a different result.
- XAI helps find problems too. **Drift** means the model gets worse over time, because real data becomes different from the training data.
- Uses: finance, healthcare, criminal justice. It helps with regulation, and lets a person challenge a decision.

## Common mistakes

- "If the model is accurate, we do not need explanations." No. People, regulators and customers may need the reason.
- "The developers always know why." No.

## Question ideas

**Easy: What does "black box" mean in AI?**
Good answer: we see the input and the output, but not how the model reached the result.

**Medium: What is drift?**
Good answer: performance gets worse over time because real data becomes different from the training data.

**Hard: A bank's AI refuses a loan and the customer asks why. How does explainable AI help?**
Good answer: it shows the main factors and what could change the result; it supports trust, regulation and the right to challenge the decision.
