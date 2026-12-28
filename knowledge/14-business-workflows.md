# 14. Business workflows

- Video: [Building AI Agents for Real-World Problems & Workflows](https://www.youtube.com/watch?v=4Vg2aVtrX8k) (IBM Technology)
- Full transcript: `video-transcripts/14-business-workflows.txt`
- Sections in the video: Coordination and workflows, Orchestrating complex tasks, Policy-governed execution, Handling process exceptions, Triage and routing at scale, Designing reliable agents

## Key ideas

- Many agents look good in a demo but fail in real work. Real work has many systems, rules, approvals and exceptions.
- A good agent is a **coordinator**. It moves work between systems, applies the rules, and knows when to call a person.
- Four common patterns:
  1. **Orchestration**: many steps across systems. Example: onboarding a new employee.
  2. **Actions controlled by policy**: safe requests are done automatically, risky ones are escalated. Example: IT support.
  3. **Exceptions**: normal cases flow through, unusual cases go to a person. Example: invoice processing.
  4. **Triage and routing**: sort many requests and send them to the right team. Example: customer service.
- Reliable agents have a **narrow job**, clear rules, a **human in the loop**, and good connections to existing systems.
- The hard part is often not the reasoning. It is coordinating the systems reliably.

## Common mistakes

- "The best agent has the most freedom." No. Its value comes from fitting the workflow, limits and controls.
- "Agents replace the people." In these patterns, people handle exceptions and risky decisions.

## Question ideas

**Easy: What does "human in the loop" mean?**
Good answer: a person checks or approves certain steps, especially risky or unclear ones.

**Medium: Why do some agents work in a demo but fail in a real company?**
Good answer: real work has many systems, policies, approvals and exceptions that the demo did not include.

**Hard: How would you use an agent to process supplier invoices?**
Good answer: extract the data, match it with orders, check the rules, approve normal cases, send mismatches or missing data to a person, update the systems.
