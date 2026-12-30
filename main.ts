import fs from "fs";

// Count CSV fields per line with the brief's scanner, taken to the letter:
// a double-quote toggles the in-quotes flag, except that a double-quote
// immediately followed by another double-quote while inside quotes consumes
// both as one literal quote and leaves the flag on. A comma while the flag
// is off starts a new field, so a line's field count is one plus its
// outside-quote commas (an empty line has one field). The flag starts off
// at the beginning of every line, and a line ends at an LF and nowhere else.
//
// Only the bytes for LF (0x0A), double-quote (0x22) and comma (0x2C) mean
// anything. UTF-8 encodes every other character with bytes of 0x80 or more
// (or other ASCII bytes), so scanning the raw bytes gives exactly the same
// answer as scanning characters, whatever scripts, emoji, BOM or NUL
// characters the file holds. One pass over at most 12,000,000 bytes is far
// inside every time limit, and nothing recurses, so lines with tens of
// thousands of commas or double-quotes are fine.

const LF = 0x0a;
const QUOTE = 0x22;
const COMMA = 0x2c;

const name = fs.readdirSync("/input")[0];
const data = fs.readFileSync("/input/" + name);

const answers = [];
let fields = 1;
let inQuotes = false;
let lineHasBytes = false;

for (let i = 0; i < data.length; i++) {
  const byte = data[i];
  if (byte === LF) {
    answers.push(fields);
    fields = 1;
    inQuotes = false;
    lineHasBytes = false;
  } else if (byte === QUOTE) {
    lineHasBytes = true;
    if (inQuotes && data[i + 1] === QUOTE) {
      // Doubled double-quote inside quotes: one literal quote, flag stays on.
      i++;
    } else {
      inQuotes = !inQuotes;
    }
  } else {
    lineHasBytes = true;
    if (byte === COMMA && !inQuotes) {
      fields++;
    }
  }
}

// The brief guarantees one trailing LF, so normally nothing is left over.
// If a final line ever lacked its LF, still answer for it; an empty file
// has no lines and gets an empty answer.
if (lineHasBytes) {
  answers.push(fields);
}

const output = answers.length === 0 ? "" : answers.join("\n") + "\n";
fs.writeFileSync("/output/" + name.replace(/\.in$/, ".out"), output);
