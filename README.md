# Signal Convolution Simulator

A client-side web application for plotting two functions and visualizing their convolution and fast Fourier transforms (FFT). The application uses vendored JavaScript libraries and does not require a backend or runtime package installation.

## Prerequisites

- [Git](https://git-scm.com/downloads)
- [Node.js 20 or newer](https://nodejs.org/) and npm, for the development server and checks
- A Chromium browser for browser tests; Playwright can install one automatically

## Setup and run

```sh
git clone https://github.com/amirphl/Signal-Convolution-Simulator.git
cd Signal-Convolution-Simulator
npm ci
npm start
```

Open <http://127.0.0.1:8765>. The server only listens on the local machine. To use a different port, run `PORT=9000 npm start`.

## Usage example

1. Keep the default `sin(x)` expression for **f(x)** and `cos(x)` for **g(x)**.
2. Keep both ranges at `[-3, 3]` and both shifts at `0`.
3. Select **Calculate Convolution**. The convolution appears below the button; this calculation can take several seconds.
4. Select **Calculate FFT: F(f)** or **Calculate FFT: G(f)** to display the corresponding FFT magnitude.
5. To try another expression, edit a function field and press Enter. For example, enter `heaviside(x) - heaviside(x - 1)` for a unit pulse. Supported expressions use [math.js syntax](https://mathjs.org/docs/expressions/syntax.html).

The range sliders set the plotted and sampled interval. Shift sliders evaluate `f(x - shift)` and `g(x - shift)`. Hover over a plot to zoom, autoscale, or save it.

## Tests, lint, and build

Install Playwright's Chromium once, then run all checks:

```sh
npx playwright install chromium
npm test
npm run lint
npm run build
```

`npm test` runs numerical tests for function evaluation and convolution, followed by Chromium smoke tests that load the app, plot both functions, calculate convolution and FFTs, and check error handling. Use `npm run test:unit` or `npm run test:e2e` to run either group separately.

On macOS, an existing Chrome installation can be used instead:

```sh
PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH="/Applications/Google Chrome.app/Contents/MacOS/Google Chrome" npm run test:e2e
```

The lint command checks JavaScript syntax. The build command creates a deployable static site in `dist/`; that directory is generated and should not be committed.

## Contributing

See [CONTRIBUTING.md](CONTRIBUTING.md) for the branch, validation, and pull request workflow. Bug reports and feature requests can be filed using the issue templates.

## License

This project is licensed under the [MIT License](LICENSE).
