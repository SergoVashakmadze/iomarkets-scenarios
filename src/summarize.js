// Usage rows: { model, input_tokens, output_tokens }. Returns one total per model, in order of first appearance.
export function summarize(rows) {
	const out = [];
	for (const r of rows) {
		const mine = rows.filter((x) => x.model === r.model);
		const t = {
			model: r.model,
			input_tokens: mine.reduce((n, x) => n + Number(x.input_tokens), 0),
			output_tokens: mine.reduce((n, x) => n + Number(x.output_tokens), 0),
		};
		const i = out.findIndex((x) => x.model === r.model);
		if (i < 0) out.push(t);
		else out[i] = t;
	}
	return out;
}
