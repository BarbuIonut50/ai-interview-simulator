# 11. Tool calling

- Video: [What is Tool Calling? Connecting LLMs to Your Data](https://www.youtube.com/watch?v=h8gMhXYAv1k) (IBM Technology)
- Full transcript: `video-transcripts/11-tool-calling.txt`
- Sections in the video: Introduction to tool calling, Tool calling workflow example, Limitations of traditional calling, Embedded tool calling

## Key ideas

- Tool calling connects an LLM to live data and actions: APIs, databases or code.
- **The LLM does not run the tool.** It says which tool to use and with which inputs. The application runs it.
- The steps, with a weather example:
  1. The app sends the question and a list of tools to the LLM.
  2. The LLM recommends the weather tool, with the city.
  3. The app calls the weather API.
  4. The app sends the result back to the LLM.
  5. The LLM writes the final answer, or asks for another tool.
- A **tool definition** has three parts: name, description, input parameters. The description tells the LLM when to use the tool.
- Two styles:
  - **Traditional**: your application runs the tool and handles errors.
  - **Embedded**: a library between the app and the LLM holds the definitions, runs the tools and can retry.

## Beyond the video

- The video says embedded tool calling stops hallucination. That is too strong. It helps with errors and retries, but the LLM can still choose the wrong tool.

## Common mistakes

- "The LLM calls the API by itself." No. The application or library does it.
- "Tool calling teaches the model new knowledge permanently." No. The result is only in the current context.

## Question ideas

**Easy: What is tool calling for?**
Good answer: it lets an LLM use live data or actions, through APIs, databases or code.

**Medium: Who actually runs the tool, the LLM or the application?**
Good answer: the application (or a library); the LLM only recommends the tool and its inputs.

**Hard: A chatbot often picks the wrong tool. What would you check first?**
Good answer: the tool definitions: clear names, clear descriptions of when to use each one, correct parameters; then error handling and retries.
