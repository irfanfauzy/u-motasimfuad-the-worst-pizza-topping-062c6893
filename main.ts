// Entry for make.fun bounty u-motasimfuad-the-worst-pizza-topping-062c6893:
// "The Worst Pizza Topping" — one funny line pitching a terrible pizza topping.
//
// The entry is a single fixed line (101 characters, well under the 200-char
// gate). It is written byte-identical to /output/entry.txt; ENTRY_OUTPUT only
// exists so the program can be tested locally without /output.
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const ENTRY =
  "Mayonnaise-flavoured gummy bears: they slide off before you can regret them, which is the only mercy.";

const out = process.env.ENTRY_OUTPUT ?? "/output/entry.txt";
mkdirSync(dirname(out), { recursive: true });
writeFileSync(out, ENTRY);
