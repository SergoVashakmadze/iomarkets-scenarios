import test from "node:test";
import assert from "node:assert/strict";
import { toCsv } from "../src/export.js";

test("the CSV has a header, a row per model and a total", () => {
	const csv = toCsv([{ model: "small", input_tokens: 2000000, output_tokens: 500000, cost_usd: 2 }], 2);
	assert.equal(csv, "model,input_tokens,output_tokens,cost_usd\nsmall,2000000,500000,2.00\nTOTAL,,,2.00\n");
});
