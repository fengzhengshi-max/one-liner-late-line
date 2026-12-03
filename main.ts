import { mkdirSync, writeFileSync } from "node:fs";

// Late Line, Big Laugh — one funny excuse for being late to work.
// The line is fixed text: the program is fully deterministic and writes
// exactly the same bytes on every run.
const LINE =
  "My alarm clock quit without notice, so I had to hold auditions for its replacement.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
