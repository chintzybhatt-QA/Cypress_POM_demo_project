import { signinpage } from "../pageobjects/signin.js";

const signin = new signinpage();
let userData;

before(() => {
  cy.fixture('auth/signin').then((data) => {
    userData = data;
  });
});

describe('Sign-in Page -Tenent', () => {

  beforeEach(() => {
    cy.visit('/signin'); // Using baseUrl
    cy.waitForPageLoad();
    
 });
  it('ST01: Should render login form', () => {
    signin.verify_Form_Titles();
  });

  it('ST02: Should show error for empty fields', () => {
    signin.login_blank_field();
  });

  it('ST03: Should show error for invalid email with correct password', () => {
    signin.login_Invalid_Email_field(userData.Invalid_email, userData.password);
  });

  it('ST04: Should show error for valid email with invalid password', () => {
    signin.login_Invalid_password_field(userData.email, userData.Invalid_password);
  });

  it('ST05: Should show error for invalid email credentials with correct password', () => {
    signin.login_Invalid_EMAIL_credentials(userData.Invalid_email_credentials, userData.password);
  });

  it('ST06: Should login with valid credentials', () => {
    signin.login_valid_email_password_credentails(userData.email, userData.password);
  });

});