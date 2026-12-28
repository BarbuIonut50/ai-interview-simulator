# 18. Complete AI systems (the AI stack)

- Video: [What Is an AI Stack?](https://www.youtube.com/watch?v=RRKwmeyIc24) (IBM Technology)
- Full transcript: `video-transcripts/18-complete-ai-systems.txt`
- Sections in the video: Infrastructure layer, Data layer, Orchestration layer, Application layer, Deployment options, Model selection, Data pipelines and RAG

## Key ideas

A useful AI system is more than a model. It has five layers:

1. **Infrastructure**: the hardware, usually GPUs. Three options: your own servers (on premise), rented (cloud), or your laptop (local, for small models).
2. **Models**: choose by open or proprietary, by size (large or small), and by speciality (reasoning, tools, code, languages).
3. **Data**: your own or recent information, prepared and stored so the system can use it. RAG and vector databases are here.
4. **Orchestration**: breaks a big task into steps: plan, use tools, review the result.
5. **Application**: what the user sees. It includes the interface, the ability to edit or check sources, and connections to other tools.

- Each choice affects **quality, speed, cost and safety**.
- Example: an app that explains new scientific papers needs a data layer, because the model's knowledge stops at a cutoff date.

## Common mistakes

- "The best model gives the best product." No. The other layers matter too.
- "Every model needs a big data centre." No. Small models can run on a good laptop.

## Question ideas

**Easy: What are the layers of an AI stack?**
Good answer: infrastructure, models, data, orchestration, application.

**Medium: What does the orchestration layer do?**
Good answer: it splits a complex task into steps, such as planning, calling tools and reviewing.

**Hard: Your AI app uses an excellent model, but users say the answers are out of date. Which layer would you look at?**
Good answer: the data layer; the model has a knowledge cutoff; add recent sources through retrieval; a bigger model does not solve it.
