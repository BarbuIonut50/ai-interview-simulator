# 13. AI agents

- Video: [What are AI Agents?](https://www.youtube.com/watch?v=F8NKVhkZZWI) (IBM Technology)
- Full transcript: `video-transcripts/13-ai-agents.txt`
- Sections in the video: From models to systems, Understanding AI components, Rise of reasoning agents, Core capabilities of agents, Implementing react agents

## Key ideas

- A model alone knows only its training data. It cannot know your remaining vacation days.
- A **compound AI system** puts a model together with other parts: databases, search, checks, tools. RAG is a common example.
- The **control logic** is the path the system follows to answer.
  - In a normal system, a person programs the path.
  - In an **agent**, the LLM decides the path.
- Three abilities of an agent:
  1. **Reason**: make a plan and think through each step.
  2. **Act**: use tools such as search, a calculator or an API.
  3. **Remember**: use its own notes and past conversations.
- **ReAct** = reason + act. The agent plans, acts, looks at the result, and tries again if needed.
- Choose by the type of problem:
  - Narrow and well-defined: a fixed program is more efficient.
  - Complex and varied: an agent is useful, because you cannot program every path.
- People usually stay in the loop.

## Common mistakes

- "Any chatbot is an agent." No. An agent plans and uses tools to reach a goal.
- "Agents are always better." No. For simple tasks they add cost and unnecessary steps.

## Question ideas

**Easy: What is an AI agent?**
Good answer: a system where an LLM decides the steps to reach a goal, using reasoning, tools and memory.

**Medium: What are the three main abilities of an agent?**
Good answer: reasoning, acting with tools, memory.

**Hard: Employees only ask how many vacation days they have left. Would you build an agent?**
Good answer: probably not; the problem is narrow; a fixed path to the database is cheaper and more reliable; an agent makes sense for varied, complex requests.
