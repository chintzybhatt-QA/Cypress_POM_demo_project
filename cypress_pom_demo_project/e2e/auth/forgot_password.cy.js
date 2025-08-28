import { ForgotPassword } from "../pageobjects/forgot_password";
import { signinpage } from "../pageobjects/signin";

const signin = new signinpage();
const forgotPass = new ForgotPassword();
let userData;

before(() => {
  cy.fixture('auth/signin').then((data) => {
    userData = data;
  });
});

describe('Forgot Password Page', () => {
  beforeEach(() => {
    cy.visit('/signin');
  });

  it('Testcase-ST07: Should render Forgot Password form', () => {
    forgotPass.navigate_to_forgot_password_and_titlesverify();
  });

  it('Testcase-ST08: Should show error on blank email', () => {
    forgotPass.navigate_to_forgot_password();
    forgotPass.forgot_password_blank_field();
  });

  it('Testcase-ST09: Should show error on invalid email', () => {
    forgotPass.navigate_to_forgot_password();
    forgotPass.forgot_password_invalid_email(userData.Invalid_email);
  });
  it('Testcase-ST10: Should show success message on valid email', () => {
    forgotPass.navigate_to_forgot_password();
    forgotPass.forgot_password_Valid_email(userData.email);
  });

});
