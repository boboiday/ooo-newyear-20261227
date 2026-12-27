import { mkdirSync, writeFileSync } from "node:fs";

const reply =
  "I'm away for New Year's Day practising my resolution to set boundaries, and this auto-reply is the boundary wearing a name badge.";

// The name-badge boundary still has to fit the one-line gate before it greets anyone.
if (reply.length < 1 || reply.length > 280) {
  throw new Error("the boundary badge fell outside the reply length gate");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", reply + "\n", "utf8");
