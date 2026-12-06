import test from "node:test";
import assert from "node:assert/strict";
import { cost, modelCost, roundCents, sumCents } from "../src/money.js";

test("cost is tokens over a million times the price", () => {
	assert.equal(cost(500000, 3), 1.5);
});
test("a model's cost is input plus output, in cents", () => {
	assert.equal(modelCost({ input_tokens: 2000000, output_tokens: 500000 }, { input: 0.5, output: 2 }), 2);
});
test("rounding is half up to the cent", () => {
	assert.equal(roundCents(2.345), 2.35);
	assert.equal(roundCents(0.004), 0);
	assert.equal(roundCents(1.005), 1.01);
	assert.equal(roundCents(2.675), 2.68);
});
test("the total adds the rounded costs", () => {
	assert.equal(sumCents([2, 2.7]), 4.7);
});
