# usage-report

A small tool that turns a month of AI usage rows into a cost report.

```js
import { report } from "./src/report.js";
const csv = report(rows, pricing); // CSV text: model, input_tokens, output_tokens, cost_usd
```

- `src/pricing.js`: reads the price list a provider's API returns (USD per million tokens).
- `src/summarize.js`: adds up usage rows per model.
- `src/money.js`: cost arithmetic and rounding.
- `src/export.js`: writes the CSV.
- `src/fetch.js`: reads every page of a paged API.

## More

- Run the tests with `npm test`. There are no dependencies.
- Decisions that look odd but are on purpose are written down in `docs/decisions.md`.
