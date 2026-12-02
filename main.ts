// Adulthood, Reviewed in One Sentence — entrypoint.
// Writes one sentence (1-160 chars, <=25 words) to <MAKEFUN_OUTPUT_DIR>/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY =
  "Do not buy: adulthood's main feature is lying awake at 3am rehearsing a phone call you could have sent as an email.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, ENTRY, "utf8");
