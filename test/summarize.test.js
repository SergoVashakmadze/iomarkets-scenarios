import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { summarize } from "../src/summarize.js";

const rows = JSON.parse(readFileSync(new URL("./fixtures/usage.json", import.meta.url), "utf8"));

test("usage rows add up per model", () => {
	assert.deepEqual(summarize(rows), [
		{ model: "small", input_tokens: 2000000, output_tokens: 500000 },
		{ model: "large", input_tokens: 400000, output_tokens: 100000 },
	]);
});
