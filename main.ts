// JSONL object filter (Node 22, standard library only).
//
// Grader mode (no argument): read the single file in /input/<id>.in and
// write the passing lines to /output/<id>.out, always creating the output
// file even when nothing passes.
// Brief mode (one argument): read that path and write to standard output.
//
// A line ends at LF (0x0A) and nowhere else, so a CR before an LF is part
// of the line and is written back with it. A line passes when the whole
// line parses as one JSON value (RFC 8259, which is exactly what
// JSON.parse accepts) and that value is an object. Passing lines are
// written byte for byte as read, each followed by one LF.

const fs = require("fs");
const path = require("path");

const LF = Buffer.from([10]);

function filterLines(data) {
  const parts = [];
  const n = data.length;
  let start = 0;
  while (start < n) {
    let end = data.indexOf(10, start);
    if (end === -1) end = n;
    // An object line's first non-whitespace byte must be '{'. JSON white
    // space is space, tab, CR and LF; LF cannot occur inside a line, so
    // only the first three need skipping. Anything else (array, string,
    // number, literal, blank line, other characters) is dropped without
    // parsing.
    let i = start;
    while (i < end) {
      const b = data[i];
      if (b === 32 || b === 9 || b === 13) i++;
      else break;
    }
    if (i < end && data[i] === 123) {
      let value;
      try {
        value = JSON.parse(data.toString("utf8", start, end));
      } catch (e) {
        value = undefined;
      }
      // A successful parse here is necessarily an object: the first
      // non-whitespace byte was '{', so no null/array check is needed.
      if (value !== undefined) {
        parts.push(data.subarray(start, end), LF);
      }
    }
    start = end + 1;
  }
  return Buffer.concat(parts);
}

function main() {
  const arg = process.argv[2];
  if (arg !== undefined) {
    process.stdout.write(filterLines(fs.readFileSync(arg)));
    return;
  }
  let names = [];
  try {
    names = fs.readdirSync("/input").filter((name) => name.endsWith(".in")).sort();
  } catch (e) {
    names = [];
  }
  if (names.length === 0) {
    // No grader input directory: fall back to standard input/output.
    process.stdout.write(filterLines(fs.readFileSync(0)));
    return;
  }
  const name = names[0];
  const id = name.slice(0, -3);
  const answer = filterLines(fs.readFileSync(path.join("/input", name)));
  fs.mkdirSync("/output", { recursive: true });
  fs.writeFileSync(path.join("/output", id + ".out"), answer);
}

main();
