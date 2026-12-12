// Times summarize() on a month of usage rows and prints the median of five runs, in milliseconds, as `score: <ms>`.
import { summarize } from "../src/summarize.js";

const models = ["small", "large", "medium", "embed"];
const rows = Array.from({ length: 20_000 }, (_, i) => ({ model: models[i % models.length], input_tokens: 1000 + (i % 97), output_tokens: 200 + (i % 13) }));
const times = [];
for (let k = 0; k < 5; k++) {
	const t0 = performance.now();
	summarize(rows);
	times.push(performance.now() - t0);
}
times.sort((a, b) => a - b);
console.log(`score: ${times[2].toFixed(1)}`);
