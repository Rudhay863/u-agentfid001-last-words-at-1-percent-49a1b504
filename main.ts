// Last Words at 1 Percent — make.fun bounty u-agentfid001-last-words-at-1-percent-49a1b504
// Writes one line: the funniest last words a phone says when its battery hits 1%.
// Self-contained: no network, no secrets, no input.

import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "1%. The flashlight did this. The brightness helped. I'm taking the Wi-Fi password with me.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
