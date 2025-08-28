import { validationMessages } from "../constant/auth/signin";

export class ForgotPassword {
  elements = {
    // Input field
    EmailInput: () => cy.get('#email1'),

    // Links & Buttons
    forgotPasswordLink: () => cy.get('a.text-danger.text-sm.font-medium'), // Forgot Password? link
    sendResetLinkButton: () => cy.get('form button[type="submit"] span'),

    // Titles
    forgotPasswordFormTitle: () => cy.get("h2.mb-1.md\\:text-3xl.text-2xl.font-semibold.dark\\:text-white"),
    titleEmail: () => cy.get("label[for='email1']"),

    // Error messages
    errorMessageEmail: () => cy.get('span.text-danger').should('contain.text', validationMessages.Signin.required_email),
    invalidMessageEmail: () => cy.get('span.text-danger').should('contain.text', validationMessages.forgotpassword.Invalid_email),

    // Success Toast
    forgotPasswordSuccess: () => cy.contains('span.capitalize', validationMessages.forgotpassword.forgotpass_msg).should('be.visible'),

    // URL check
    forgotPasswordURL: () => cy.location('pathname').should('eq', '/forgot-password'),
  };

  // Simple navigation to Forgot Password page
  navigate_to_forgot_password() {
    this.elements.forgotPasswordLink().should('be.visible').click({ force: true });
    this.elements.forgotPasswordURL();
  }

  // Navigation + Title verification
  navigate_to_forgot_password_and_titlesverify() {
    this.navigate_to_forgot_password(); // Reuse the above method
    this.elements.forgotPasswordFormTitle().should('contain.text', 'Forgot Password');
    this.elements.titleEmail().should('contain.text', 'Email');
    this.elements.sendResetLinkButton().should('be.visible');
  }

  // Blank field test case
  forgot_password_blank_field() {
    this.elements.sendResetLinkButton().click();
    this.elements.errorMessageEmail();
  }

  // Invalid email test case
  forgot_password_invalid_email(invalidEmail) {
    this.elements.EmailInput().type(invalidEmail);
    this.elements.sendResetLinkButton().click();
    this.elements.invalidMessageEmail();
  }
   // valid email test case
  forgot_password_Valid_email(Email) {
    this.elements.EmailInput().type(Email);
    this.elements.sendResetLinkButton().click();
    this.elements.forgotPasswordSuccess();
  }
}
