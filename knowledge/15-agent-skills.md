# 15. Agent skills

- Video: [What AI Agent Skills Are and How They Work](https://www.youtube.com/watch?v=Lg-meK5IU8Q) (IBM Technology)
- Full transcript: `video-transcripts/15-agent-skills.txt`
- Sections in the video: The problem with AI agents, Defining an agent skill, Efficient skill execution, Skills vs. other methods, Best practices and safety

## Key ideas

- LLMs know many facts, but they do not know **how your work is done**. A skill gives them that: step-by-step know-how (**procedural knowledge**).
- A skill is a folder with a `SKILL.md` file.
  - At the top: a **name** and a **description**. Both are required. The description says when to use the skill.
  - Below: the instructions, in plain markdown.
  - Optional folders: scripts, references, assets.
- **Progressive disclosure** saves space in the context window. It has three levels:
  1. At the start, load only names and descriptions.
  2. When a request matches, load the full instructions.
  3. Load extra files only when they are needed.
- Compare four ways to add knowledge:

| Way | What it gives |
| --- | --- |
| MCP | Access to tools |
| RAG | Facts, looked up when needed |
| Fine-tuning | Knowledge built into the model; costly to redo |
| Skills | How to do a task |

- The format is an open standard, so one skill can work in several AI tools.
- **Safety**: a skill can contain scripts that run on your computer. Review it before you install it.

## Common mistakes

- "A skill gives the agent access to an API." No. That is MCP or tool calling. The skill explains when and how to use it.
- "All skills are loaded fully at the start." No.

## Good to know for the interview

- This interview simulator is itself built with a skill.

## Question ideas

**Easy: What is an agent skill?**
Good answer: a folder with a SKILL.md file that teaches an agent how to do a specific task.

**Medium: Why does an agent load only the name and description of a skill at first?**
Good answer: to save space in the context window; the full instructions load only when the task matches.

**Hard: A colleague finds a free skill online and wants to install it today. What do you advise?**
Good answer: review it first; it may contain scripts, hidden instructions or malware; treat it like any other software; check what it can access.
