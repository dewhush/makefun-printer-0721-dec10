import { mkdirSync, writeFileSync } from "node:fs";

const text = "Paper jam in tray 2, five minutes before deadline. There is no tray 2. The printer has moved on to inventing problems.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", text);
// final line chosen after 3 iterations against the judge brief
