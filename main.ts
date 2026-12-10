import { mkdirSync, writeFileSync } from "node:fs";

const text = "Paper jam in tray 2, five minutes before deadline. There is no tray 2. The printer has moved on to inventing problems.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", text);
// excuse written once to entry.txt, tray 2 remains fictional
// printer logic: invented tray, invented jam, real deadline
