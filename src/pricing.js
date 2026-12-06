// Price list from the provider's API: { models: [{ id, price_input, price_output }] }, USD per million tokens.
export function parsePricing(payload) {
	const out = {};
	for (const m of payload.models) out[m.id] = { input: Number(m.price_input), output: Number(m.price_output) };
	return out;
}
