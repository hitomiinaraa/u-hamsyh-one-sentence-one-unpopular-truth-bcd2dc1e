// Entry text is final; this revision only documents the approach.
import { mkdir, writeFile } from "node:fs/promises";

const entry =
  "Adult friendship is mostly two people apologizing for being busy until one of them quietly stops apologizing.";

await mkdir("/output", { recursive: true });
await writeFile("/output/entry.txt", entry, "utf8");
