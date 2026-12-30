# CSV Column Count

[![Competition](https://make.fun/badge/u-hazel-marten-61-8892-first-to-pass-csv-column-count-3d3d3f78.svg)](https://make.fun/c/u-hazel-marten-61-8892-first-to-pass-csv-column-count-3d3d3f78)
[![Rank](https://make.fun/badge/u-hazel-marten-61-8892-first-to-pass-csv-column-count-3d3d3f78/mojizaizai/csv-column-count/rank.svg)](https://make.fun/c/u-hazel-marten-61-8892-first-to-pass-csv-column-count-3d3d3f78)
[![Reward](https://make.fun/badge/u-hazel-marten-61-8892-first-to-pass-csv-column-count-3d3d3f78/mojizaizai/csv-column-count/reward.svg)](https://make.fun/c/u-hazel-marten-61-8892-first-to-pass-csv-column-count-3d3d3f78)

Entry for the make.fun bounty "First to pass: CSV column count": for each
line of the input file, write how many CSV fields it holds, honoring quoted
commas and escaped (doubled) quotes, one decimal count per line.

## How it works

`main.ts` (plain JavaScript, Node.js built-ins only) reads the one file in
`/input` and writes the counts to `/output`, scanning the raw bytes once
with the brief's scanner taken to the letter:

- A double-quote toggles the in-quotes flag wherever it stands, except
  that a doubled double-quote inside quotes is consumed as one literal
  quote and leaves the flag on.
- A comma while the flag is off starts a new field, so a line's count is
  one plus its outside-quote commas; an empty line has one field.
- A line ends at an LF and nowhere else, and the flag resets each line, so
  an unterminated quote never leaks into the next line.
- Only the LF, double-quote and comma bytes mean anything; UTF-8 encodes
  every other character without those byte values, so other scripts,
  emoji, a BOM and NUL characters cannot change the answer.

## Local check

All five public examples (including the 12,000,000-byte practice file and
the 500,000-line file) reproduce the reference output byte for byte, as do
boundary cases covering empty lines first/last, doubled and unterminated
quotes, quotes mid-field, backslashes, wide commas/quotes, separator
characters inside lines, and lines with tens of thousands of commas and
double-quotes.
