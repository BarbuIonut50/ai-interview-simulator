# 23. Synthetic data

- Video: [What is Synthetic Data?](https://www.youtube.com/watch?v=HIusawrGBN4) (IBM Technology)
- Full transcript: `video-transcripts/23-synthetic-data.txt`
- Sections in the video: Defining synthetic data, Uses and benefits, AI application and examples, Challenges and limitations, Generation and conclusion

## Key ideas

- **Synthetic data** is made by a computer. It copies the patterns of real data, but it does not come from real events.
- Why use it: real data is often **rare** or **confidential**, such as medical or financial records.
- Benefits: cheap, large amounts, already labelled correctly, and it can be designed to reduce bias.
- Uses: training AI models, testing fraud detection, testing self-driving cars on roads that do not exist.
- Limits: it can miss the variety of real life, above all rare and surprising events.
- Ways to make it:
  - change existing data, for example by adding noise
  - **GANs** (generative adversarial networks), which learn from existing data
  - generators based on statistics

## Beyond the video

- Synthetic data can also copy bias from the original data. It is not automatically fair or private. It must be checked.

## Common mistakes

- "Synthetic data is fake, so it is useless." No. It is useful if it follows real patterns.
- "It can fully replace real data." No. Test the model on real data too.

## Question ideas

**Easy: What is synthetic data?**
Good answer: data created by a computer that imitates the patterns of real data.

**Medium: Why would a hospital use synthetic data?**
Good answer: real patient data is confidential and hard to share; synthetic data allows training and testing.

**Hard: A team trained a fraud model only on synthetic data. What is the risk?**
Good answer: it may miss real, unexpected fraud; the data may not match reality; test on real data before using it.
