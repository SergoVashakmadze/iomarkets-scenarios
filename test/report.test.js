import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { report } from "../src/report.js";

const read = (f) => JSON.parse(readFileSync(new URL("./fixtures/" + f, import.meta.url), "utf8"));

test("the whole report for the month", () => {
	assert.equal(report(read("usage.json"), read("pricing-api.json")), "model,input_tokens,output_tokens,cost_usd\nsmall,2000000,500000,2.00\nlarge,400000,100000,2.70\nTOTAL,,,4.70\n");
});
