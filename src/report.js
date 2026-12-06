import { parsePricing } from "./pricing.js";
import { summarize } from "./summarize.js";
import { modelCost, sumCents } from "./money.js";
import { toCsv } from "./export.js";

export function report(rows, pricingPayload) {
	const price = parsePricing(pricingPayload);
	const lines = summarize(rows).map((t) => ({ ...t, cost_usd: modelCost(t, price[t.model]) }));
	return toCsv(lines, sumCents(lines.map((l) => l.cost_usd)));
}
