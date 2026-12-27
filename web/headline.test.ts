import assert from "node:assert/strict";
import fs from "node:fs";
import { test } from "node:test";
import { noMarks } from "./headline.ts";

const cases = JSON.parse(fs.readFileSync(new URL("./headline.cases.json", import.meta.url), "utf8")) as { noMarks: { name: string; text: string; want: string }[] };

test("noMarks: every case of headline.cases.json (the iPhone and Android run them too)", () => {
  for (const c of cases.noMarks) assert.equal(noMarks(c.text), c.want, c.name);
});
