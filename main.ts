import { mkdirSync, writeFileSync } from "node:fs";

const story =
  "For forty years the lighthouse keeper lit the lamp for his lost wife's ship; on his last night before automation, a small boat flashed her lantern code back — his daughter, home at last, carrying his grandson.";

const destination = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(destination, { recursive: true });
writeFileSync(`${destination}/entry.txt`, story + "\n");
