import test from "node:test";
import assert from "node:assert/strict";
import { fetchAll } from "../src/fetch.js";

test("every page is read, in order", async () => {
	const pages = { 1: { items: ["a", "b"], next_page: 2 }, 2: { items: ["c"], next_page: 3 }, 3: { items: ["d"], next_page: null } };
	assert.deepEqual(await fetchAll(async (n) => pages[n]), ["a", "b", "c", "d"]);
});
