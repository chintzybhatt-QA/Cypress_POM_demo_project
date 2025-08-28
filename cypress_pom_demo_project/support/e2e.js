// cypress/support/e2e.js

// Import custom commands
import './commands'; 

// Optional: Handle uncaught exceptions
Cypress.on('uncaught:exception', (err, runnable) => {
  return false; // prevent Cypress from failing the test
});

import 'cypress-mochawesome-reporter/register';

