import { writeFile } from "node:fs/promises";

const prompts = [
  "Which Greek startups are developing AI for radiology?",
  "Which companies are building AI tools to support non-contrast head CT review?",
  "Who develops Orasis AI, and is it available for clinical use?",
  "Which medical imaging AI startups invite hospitals to help design their software?",
];

const { OPENAI_API_KEY, DISCOVERY_MODEL } = process.env;
if (!OPENAI_API_KEY || !DISCOVERY_MODEL) {
  throw new Error(
    "Enable the optional citation check with OPENAI_API_KEY and DISCOVERY_MODEL.",
  );
}

const samples = [];
for (const prompt of prompts) {
  const response = await fetch("https://api.openai.com/v1/responses", {
    method: "POST",
    headers: {
      Authorization: "Bearer " + OPENAI_API_KEY,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      model: DISCOVERY_MODEL,
      store: false,
      tools: [{ type: "web_search" }],
      tool_choice: "required",
      input: prompt + " Search the web and give a brief answer with citations.",
    }),
    signal: AbortSignal.timeout(90000),
  });
  if (!response.ok)
    throw new Error("Citation request failed with HTTP " + response.status);
  const { output, status } = await response.json();
  if (
    status !== "completed" ||
    !output.some((item) => item.type === "web_search_call")
  ) {
    throw new Error("No completed web search for " + prompt);
  }
  const paragraphs = output
    .filter((item) => item.type === "message")
    .flatMap((item) => item.content)
    .filter((part) => part.type === "output_text");
  const answer = paragraphs.map((part) => part.text).join("\n");
  if (!answer) throw new Error("Empty response for " + prompt);
  const citations = [
    ...new Set(
      paragraphs
        .flatMap((part) => part.annotations ?? [])
        .filter((note) => note.type === "url_citation")
        .map((note) => note.url),
    ),
  ];
  const mentioned = /bioanalytix|orasis ai/i.test(answer);
  const cited = citations.some((url) =>
    ["bioanalytix.info", "www.bioanalytix.info"].includes(
      new URL(url).hostname,
    ),
  );
  samples.push({ prompt, mentioned, cited, answer, citations });
  console.log(prompt, { mentioned, cited });
}
await writeFile(
  "citation-samples.json",
  JSON.stringify(
    {
      checkedAt: new Date().toISOString(),
      model: DISCOVERY_MODEL,
      samples,
    },
    null,
    2,
  ),
);
