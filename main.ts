// azazex-firmware — Till Firmware Do Us Part
// One-line wedding vow between two devices, sworn in tech wordplay.
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const LINE =
  "In full bars and in dead zones, through every reboot and update, I vow to sync my heartbeat with yours at 5 GHz and charge beside you nightly — till firmware do us part.";

const outPath = "output/entry.txt";
mkdirSync(dirname(outPath), { recursive: true });
writeFileSync(outPath, LINE + "\n", "utf8");
console.log(LINE);
