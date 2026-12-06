import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { parsePricing } from "../src/pricing.js";

const api = JSON.parse(readFileSync(new URL("./fixtures/pricing-api.json", import.meta.url), "utf8"));

test("the price list is read per model", () => {
	assert.deepEqual(parsePricing(api), { small: { input: 0.5, output: 2 }, large: { input: 3, output: 15 } });
});
