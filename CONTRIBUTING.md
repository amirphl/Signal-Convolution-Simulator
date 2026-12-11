# Contributing

Thank you for contributing to Signal Convolution Simulator.

## Development workflow

1. Fork the repository and clone your fork.
2. Create a branch from `master` with a short, descriptive name.
3. Follow the setup and run instructions in [README.md](README.md).
4. Keep changes focused and preserve the existing four-space JavaScript style.
5. Add or update tests for behavior changes and bug fixes.
6. Run the checks before submitting:

   ```sh
   npx playwright install chromium
   npm test
   npm run lint
   npm run build
   ```

7. Commit your changes and open a pull request against `master`. Describe the behavior changed, the reason, and the verification performed. Include screenshots for visible UI changes.

Do not commit `node_modules/`, `dist/`, Playwright output, or other generated files. Keep vendored third-party libraries unchanged unless deliberately upgrading them, and record the source and version when doing so.

## Reporting issues

Use the bug report template for incorrect behavior. Include the function expressions, ranges, shifts, browser, and console errors needed to reproduce it. Use the feature request template for enhancements.
