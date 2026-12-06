// CSV text for the report: one row per model, then a total row.
export function toCsv(rows, total) {
	const lines = ["model,input_tokens,output_tokens"];
	for (const r of rows) lines.push([r.model, r.input_tokens, r.output_tokens].join(","));
	lines.push(["TOTAL", "", ""].join(","));
	return lines.join("\n") + "\n";
}
