// Cost arithmetic. Rounded half up to the cent (see docs/decisions.md).
export function roundCents(x) {
	return Number(Math.round(Number(x + "e2")) + "e-2");
}

export function cost(tokens, pricePerMillion) {
	return (tokens / 1_000_000) * pricePerMillion;
}

export function modelCost(total, price) {
	return roundCents(cost(total.input_tokens, price.input) + cost(total.output_tokens, price.output));
}

export function sumCents(values) {
	return roundCents(values.reduce((a, b) => a + b, 0));
}
