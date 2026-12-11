const { defineConfig } = require('@playwright/test');

module.exports = defineConfig({
    testDir: './tests',
    testMatch: 'smoke.spec.js',
    use: {
        baseURL: 'http://127.0.0.1:8765',
        browserName: 'chromium',
        headless: true,
        launchOptions: {
            executablePath: process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH
        }
    },
    webServer: {
        command: 'npm start',
        url: 'http://127.0.0.1:8765',
        reuseExistingServer: !process.env.CI
    }
});
