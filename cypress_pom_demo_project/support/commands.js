
// ***********************************************
// Custom Cypress Commands
// ***********************************************

import { validationMessages } from "../e2e/constant/auth/signin";

// ✅ Custom Command: Login with valid credentials
Cypress.Commands.add('loginWithValidCredentials', (email, password) => {
  cy.visit('/signin');
  
  // Enter credentials
  cy.get('#email1').clear().type(email);
  cy.get('#password1').clear().type(password);
  cy.get('button[type="submit"]').click();

  // Verify success
  cy.get('.Toastify__toast-body')
    .should('contain.text', validationMessages.Signin.success_login);

  cy.url().should('include', '/dashboard');
  cy.contains(validationMessages.Signin.Dashboard_title).should('be.visible');
});

// ✅ Custom Command: Ignore all uncaught exceptions
Cypress.Commands.add('ignoreAllUncaughtExceptions', () => {
  Cypress.on('uncaught:exception', (err) => {
    console.warn('Ignoring uncaught exception:', err.message);
    return false; // Prevent Cypress from failing
  });
});

// ✅ Custom Command: Reset password to default
Cypress.Commands.add('resetPasswordToDefault', () => {
  cy.fixture('auth/signin').then((data) => {
    const email = data.email;
    const oldPassword = data.not_match_password;
    const newPassword = data.password;

    cy.visit('/signin');
    cy.get('input[name="email"]').type(email);
    cy.get('input[name="password"]').type(oldPassword);
    cy.get('button[type="submit"]').click();

    cy.get('.text-xs.max-w-44.block').click({ force: true });
    cy.contains('button', 'Change Password').click({ force: true });

    cy.get('#currentPassword').type(oldPassword);
    cy.get('#newPassword').type(newPassword);
    cy.get('#confirmPassword').type(newPassword);
    cy.contains('span', 'Change Password').click({ force: true });

    cy.get('.Toastify')
      .should('contain.text', validationMessages.changePassword.success_changepassword);
  });
});

// ✅ Custom Command: Activate page
Cypress.Commands.add('activatePage', (readySelector, timeout = 30000) => {
  cy.get('body', { timeout }).click('topLeft'); // Trigger hydration or interaction
  cy.log('Page activated by click.');
  cy.get(readySelector, { timeout }).should('be.visible'); // Wait for element
});
