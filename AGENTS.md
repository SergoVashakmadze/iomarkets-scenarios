# AGENTS.md

A dependency-free Node (ESM) project. Run all tests with `npm test` (`node --test`); one file with `node --test test/money.test.js`.

- Code is in `src/`, tests in `test/`, test data in `test/fixtures/`.
- Keep a change small and inside the module the issue is about. Do not change tests to make them pass.
- Money: read `docs/decisions.md` before touching rounding.
