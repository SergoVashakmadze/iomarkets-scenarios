// Usage rows: { model, input_tokens, output_tokens }. Returns one total per model.
export function summarize(rows) {
	const totals = {};
	for (const r of rows) {
		const t = (totals[r.model] ??= { model: r.model, input_tokens: 0, output_tokens: 0 });
		t.input_tokens += Number(r.input_tokens);
		t.output_tokens += Number(r.output_tokens);
	}
	return Object.values(totals);
}
