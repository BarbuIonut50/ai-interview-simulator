const $ = (id) => document.getElementById(id);

let rounds = [];      // finished questions, with their answers
let current = null;   // the question on the screen
let result = null;    // the feedback

function show(view) {
  for (const name of ["start", "interview", "feedback"]) $(name).hidden = name !== view;
  window.scrollTo(0, 0);
}

function showStep(index) {
  [...$("steps").children].forEach((item, i) => {
    item.classList.toggle("done", i < index);
    if (i === index) item.setAttribute("aria-current", "step");
    else item.removeAttribute("aria-current");
  });
}

function startInterview() {
  rounds = [];
  current = null;
  result = null;
  show("interview");
  goToNextStep();
}

// 0 answers: question 1. 1 answer: question 2. 2 answers: feedback.
async function goToNextStep() {
  const step = rounds.length;
  showStep(step);
  $("answer-form").hidden = true;
  $("error").hidden = true;
  $("status").textContent = `${step < 2 ? `Preparing question ${step + 1}` : "Checking your two answers"} … This can take up to a minute.`;

  try {
    const data = await askInterviewer();
    $("status").textContent = "";
    if (data.type === "question") showQuestion(data);
    else showFeedback(data);
  } catch (error) {
    $("status").textContent = "";
    $("error-text").textContent = error.message;
    $("error").hidden = false;
  }
}

async function askInterviewer() {
  let response;
  try {
    response = await fetch("/api/interview", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ rounds }),
    });
  } catch {
    throw new Error("The website cannot reach the interviewer. Check your internet connection, then try again.");
  }
  const data = await response.json().catch(() => null);
  if (!response.ok || !data) throw new Error(data?.error || "The interviewer did not answer. Try again.");
  return data;
}

function showQuestion(data) {
  current = { topic: data.topic, question: data.question };
  $("question").textContent = data.question;
  $("answer").value = "";
  $("hint").textContent = "Two to four sentences is enough. Spelling does not count.";
  $("answer-form").hidden = false;
  $("question").focus();
}

function sendAnswer(event) {
  event.preventDefault();
  const answer = $("answer").value.trim();
  if (!answer) {
    $("hint").textContent = "Write an answer first. You can also write \"I don't know\".";
    $("answer").focus();
    return;
  }
  rounds.push({ ...current, answer });
  goToNextStep();
}

function showFeedback(data) {
  result = data;
  $("feedback-text").replaceChildren(...toElements(data.feedback));
  $("review").replaceChildren(
    ...data.review.map(({ topic, video, url }) => {
      const link = Object.assign(document.createElement("a"), { href: url, textContent: video, target: "_blank", rel: "noopener" });
      const item = document.createElement("li");
      item.append(`${topic}: `, link);
      return item;
    }),
  );
  $("history").replaceChildren(
    ...rounds.flatMap(({ question, answer }, i) => [
      element("h3", `Question ${i + 1}`),
      element("p", question),
      element("p", `Your answer: ${answer}`),
    ]),
  );
  show("feedback");
  $("feedback-title").focus();
}

function element(tag, text) {
  const node = document.createElement(tag);
  node.textContent = text;
  return node;
}

// Turns the simple format of the feedback (## title, **label:** text, - item) into page elements.
function toElements(text) {
  const nodes = [];
  for (const raw of text.split("\n")) {
    const line = raw.trim();
    if (!line) continue;
    if (/^#+\s/.test(line)) {
      nodes.push(element("h3", line.replace(/^#+\s*/, "").replaceAll("**", "")));
    } else if (/^[-*•]\s/.test(line)) {
      if (nodes.at(-1)?.tagName !== "UL") nodes.push(document.createElement("ul"));
      nodes.at(-1).append(withBold("li", line.replace(/^[-*•]\s*/, "")));
    } else {
      nodes.push(withBold("p", line));
    }
  }
  return nodes;
}

function withBold(tag, text) {
  const node = document.createElement(tag);
  text.split(/\*\*(.+?)\*\*/).forEach((part, i) => node.append(i % 2 ? element("strong", part) : part));
  return node;
}

function downloadInterview() {
  const now = new Date();
  const lines = ["AI interview, website version", `Date: ${now.toLocaleString("en-GB", { dateStyle: "long", timeStyle: "short" })}`, ""];
  rounds.forEach(({ question, answer }, i) => {
    lines.push(`QUESTION ${i + 1}`, question, "", "ANSWER", answer, "");
  });
  lines.push("FEEDBACK", result.feedback.replaceAll("**", "").replace(/^#+\s*/gm, ""), "", "VIDEOS TO REVIEW");
  result.review.forEach(({ topic, video, url }) => lines.push(`${topic}: ${video} - ${url}`));

  const pad = (n) => String(n).padStart(2, "0");
  const stamp = `${now.getFullYear()}-${pad(now.getMonth() + 1)}-${pad(now.getDate())}-${pad(now.getHours())}${pad(now.getMinutes())}`;
  const url = URL.createObjectURL(new Blob([lines.join("\r\n")], { type: "text/plain;charset=utf-8" }));
  Object.assign(document.createElement("a"), { href: url, download: `website-interview-${stamp}.txt` }).click();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

$("start-button").addEventListener("click", startInterview);
$("again-button").addEventListener("click", startInterview);
$("retry-button").addEventListener("click", goToNextStep);
$("answer-form").addEventListener("submit", sendAnswer);
$("download-button").addEventListener("click", downloadInterview);
