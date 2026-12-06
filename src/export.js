// CSV text for the report: one row per model, then a total row.
export function toCsv(rows, total) {
	const lines = ["model,input_tokens,output_tokens,cost_usd"];
	for (const r of rows) lines.push([r.model, r.input_tokens, r.output_tokens, r.cost_usd.toFixed(2)].join(","));
	lines.push(["TOTAL", "", "", total.toFixed(2)].join(","));
	return lines.join("\n") + "\n";
}
