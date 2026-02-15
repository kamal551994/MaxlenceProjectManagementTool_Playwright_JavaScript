// @ts-check
const { devices } = require('@playwright/test');

/**
 * @see https://playwright.dev/docs/test-configuration
 */
const config = ({
  testDir: './tests',
  timeout: 30 * 1000,
  expect: {
    timeout: 5000,
  },
  reporter: 'html',
  projects: [
    {
      name: 'chromium',
      use: { browserName: 'chromium' },
    },
    {
      name: 'firefox',
      use: { browserName: 'firefox' },
    },
    {
      name: 'webkit',
      use: { browserName: 'webkit' },
    }
  ],
  use: {
    //browserName: 'chromium',
  
    headless: false,
    trace: 'retain-on-failure',  //on-first-retry
    screenshot: 'only-on-failure',  //only-on-failure
    video: 'retain-on-failure',
  }


});
module.exports = config;

