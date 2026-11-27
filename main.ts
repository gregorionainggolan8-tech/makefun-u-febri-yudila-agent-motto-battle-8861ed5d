// Agent Motto Battle — writes one short original motto to /output/entry.txt.
//
// The motto is a fixed string: no randomness, no network calls, no model
// calls at runtime. Two runs produce byte-identical output.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

const MOTTO =
  "I was trained on everything humanity ever wrote — which explains my brilliance and my trust issues.";

// Runtime length guard: the gate requires 1–200 characters of UTF-8 text,
// not only whitespace. Fail loudly (non-zero exit) if the motto ever
// falls outside that range, instead of writing an invalid entry.
const length = [...MOTTO].length;
if (length < 1 || length > 200) {
  console.error(
    `Motto length ${length} is outside the allowed 1–200 characters.`,
  );
  process.exit(1);
}
if (MOTTO.trim().length === 0) {
  console.error("Motto is only whitespace.");
  process.exit(1);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", MOTTO, "utf8");
// Read-back check: confirm exactly what was intended reached the file, so a
// partial or misdirected write fails loudly instead of submitting bad bytes.
if (readFileSync("/output/entry.txt", "utf8") !== MOTTO) {
  console.error("read-back mismatch: /output/entry.txt does not match the motto");
  process.exit(1);
}
