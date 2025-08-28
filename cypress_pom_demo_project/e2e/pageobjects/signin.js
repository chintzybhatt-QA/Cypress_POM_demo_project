import { validationMessages } from "../constant/auth/signin";

export class signinpage {
  elements = {
    EmailInput: () => cy.get('#email1'),
    passwordInput: () => cy.get('#password1'),
    SigninButton: () => cy.get('button[type="submit"]'),

    // Error / Success Messages
    errorMessage_Email: () => cy.get('span.text-danger'),
    errorMessage_password: () => cy.get('span.text-danger'),
    invalid_error_email_password: () => cy.get("div[role='alert'] div:nth-child(2)"),
    signin_success: () => cy.get('.Toastify'),

    // Labels & URL
    title_email: () => cy.get("label[for='email1']"),
    title_password: () => cy.get("label[for='password1']"),
    button: () => cy.get('button[type="submit"]'),
    Dashboard_URL: () => cy.location('pathname'),
    Dashboard_title: () => cy.get("h2.sm\\:text-lg.text-base.font-semibold.capitalize")
  };

  // Verify form elements
  verify_Form_Titles() {
    this.elements.title_email().should('exist');
    this.elements.title_password().should('exist');
    this.elements.button().should('exist');
  }

  // Blank fields test
  login_blank_field() {
    this.elements.SigninButton().click();
    this.elements.errorMessage_Email().should('contain.text', validationMessages.Signin.required_email);
    this.elements.errorMessage_password().should('contain.text', validationMessages.Signin.required_Password);
  }

  // Invalid Email
  login_Invalid_Email_field(invalidEmail, password) {
    this.elements.EmailInput().clear().type(invalidEmail);
    this.elements.passwordInput().clear().type(password);
    this.elements.SigninButton().click();
    this.elements.errorMessage_Email().should('contain.text', validationMessages.Signin.Invalid_email);
  }

  // Invalid Password credentials
  login_Invalid_password_field(email, invalidPassword) {
    this.elements.EmailInput().clear().type(email);
    this.elements.passwordInput().clear().type(invalidPassword);
    this.elements.SigninButton().click();
    this.elements.invalid_error_email_password().should('contain.text', validationMessages.Signin.invalidCredentials);
  }

    // Invalid Email credentials
  login_Invalid_EMAIL_credentials(email, validPassword) {
    this.elements.EmailInput().clear().type(email);
    this.elements.passwordInput().clear().type(validPassword);
    this.elements.SigninButton().click();
    this.elements.invalid_error_email_password().should('contain.text', validationMessages.Signin.invalidCredentials);
  }

  // Valid credentials
  login_valid_email_password_credentails(email, password) {
    this.elements.EmailInput().clear().type(email);
    this.elements.passwordInput().clear().type(password);
    this.elements.SigninButton().click();
    this.elements.signin_success().should('contain.text', validationMessages.Signin.success_login);
    this.elements.Dashboard_URL().should('eq', '/dashboard');
    this.elements.Dashboard_title().should('contain.text', validationMessages.Signin.Dashboard_title);
  }
}
