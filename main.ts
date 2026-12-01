import { mkdirSync, writeFileSync } from "node:fs";

// One Funny Line — a single joke that stands on its own.
//
// The setup borrows the voice of a fraud alert: a bank flagging a payment
// as suspicious activity. The twist is that nothing was stolen and nothing
// shady happened at all — the "crime" is simply buying groceries, which
// reframes the everyday cost of food as the suspicious part. The humour
// comes from that one reversal, delivered in a single sentence.
//
// Why it works as a one-liner: the first half sounds like a real alert
// anyone could get on their phone, so the reader is already nodding along
// before the second half pulls the rug out. No setup beyond the alert, no
// explanation after the punchline — the joke ends the moment it lands, and
// the em dash is the hinge the whole turn swings on.
const line =
  "My bank flagged my grocery shop as suspicious activity — apparently buying food is now a crime.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");
console.log(`Wrote ${line.length} chars to /output/entry.txt`);
console.log(line);
