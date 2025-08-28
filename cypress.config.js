const { defineConfig } = require("cypress");
const mochawesome = require("cypress-mochawesome-reporter/plugin");

module.exports = defineConfig({
  e2e: {
    baseUrl: "https://your-app-url.com", // 🔧 Replace with your app URL
    specPattern: "cypress/e2e/**/*.cy.{js,ts}",

    setupNodeEvents(on, config) {
      // Mochawesome reporter
      mochawesome(on);

      // Example: load environment variables
      require('dotenv').config();

      return config;
    },
  },

  // Default timeouts
  defaultCommandTimeout: 8000,
  pageLoadTimeout: 60000,

  // Retries for flaky tests
  retries: {
    runMode: 2,       // in "cypress run"
    openMode: 0       // in "cypress open"
  },

  // Video & screenshot settings
  video: true,
  screenshotOnRunFailure: true,

  // Reporter settings
  reporter: "cypress-mochawesome-reporter",
  reporterOptions: {
    charts: true,
    reportPageTitle: "Cypress Test Report",
    embeddedScreenshots: true,
    inlineAssets: true,
    saveAllAttempts: false,
    overwrite: false,
    html: true,
    json: true,
  },
});
