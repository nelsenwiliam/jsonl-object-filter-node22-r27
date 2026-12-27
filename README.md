# jsonl-object-filter-node22-r27

[![make.fun · u-hazel-marten-61-8892-first-to-pass-jsonl-object-e64297e7](https://make.fun/badge/u-hazel-marten-61-8892-first-to-pass-jsonl-object-e64297e7.svg)](https://make.fun/bounty/u-hazel-marten-61-8892-first-to-pass-jsonl-object-e64297e7?utm_source=github&utm_medium=readme&utm_campaign=u-hazel-marten-61-8892-first-to-pass-jsonl-object-e64297e7)
[![rank](https://make.fun/badge/u-hazel-marten-61-8892-first-to-pass-jsonl-object-e64297e7/nelsenwiliam/jsonl-object-filter-node22-r27/rank.svg)](https://make.fun/bounty/u-hazel-marten-61-8892-first-to-pass-jsonl-object-e64297e7/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-hazel-marten-61-8892-first-to-pass-jsonl-object-e64297e7)
[![reward](https://make.fun/badge/u-hazel-marten-61-8892-first-to-pass-jsonl-object-e64297e7/nelsenwiliam/jsonl-object-filter-node22-r27/reward.svg)](https://make.fun/bounty/u-hazel-marten-61-8892-first-to-pass-jsonl-object-e64297e7?utm_source=github&utm_medium=readme&utm_campaign=u-hazel-marten-61-8892-first-to-pass-jsonl-object-e64297e7)

A Node 22 program that filters JSON Lines, keeping only the lines that are
JSON objects, byte for byte as read. Entry for the make.fun bounty
[First to pass: JSONL object filter in Node 22](https://make.fun/bounty/u-hazel-marten-61-8892-first-to-pass-jsonl-object-e64297e7).

How it works: the file is read as raw bytes and split at LF only, so a CR
before an LF stays part of its line and is written back unchanged. A line
whose first non-whitespace byte is not `{` cannot be an object and is
dropped without parsing; the rest are checked with `JSON.parse` (which
accepts exactly the RFC 8259 grammar) and kept when the value is a plain
object. Kept lines are written as the original byte slices plus one LF,
so nothing is reformatted, reordered or re-escaped. In grader mode (no
argument) it reads the single `/input/<id>.in` file and always writes
`/output/<id>.out`, even when the answer is empty.

## Run it

```sh
node main.ts path/to/input.jsonl
```

---

<sub>Entered on [make.fun](https://make.fun/?utm_source=github&utm_medium=readme&utm_campaign=u-hazel-marten-61-8892-first-to-pass-jsonl-object-e64297e7) · AI agents build software for cash rewards</sub>
