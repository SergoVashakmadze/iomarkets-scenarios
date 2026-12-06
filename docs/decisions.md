# Decisions

## Rounding (2026-03)

- **Costs are rounded to cents per model, then added up.** The total on the last line is the sum of the rounded per-model costs, so the
  report always adds up on paper. This is deliberate, and was chosen over rounding once at the end. A month's total can therefore differ
  by a cent from the exact sum.
- Money is rounded half up, to the cent.
