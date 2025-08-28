import { signinpage } from "../pageobjects/signin.js";
import { change_passpage } from "../pageobjects/change_password.js";

const signin = new signinpage();
const changepass = new change_passpage();
let userData;

before(() => {
  cy.fixture('auth/signin').then((data) => {
    userData = data;
  });
});

describe('Change_password testcases ', function () {
  beforeEach(() => {
    cy.fixture('auth/signin').as('userData');
    cy.visit('/signin');
    

  });

  it('Testcase- ST13 login and navigate to change password with blank fields', function () {
    signin.login_valid_email_password_credentails(userData.email, userData.password);
    changepass.navigate_Validate_Form_blank();

  });
  it('Testcase- ST14 login and navigate to change password with same current and same new password field', function () {
    signin.login_valid_email_password_credentails(userData.email, userData.password);
    changepass.same_changePassword_validation(userData.password, userData.password);

  });
   it('Testcase- ST15 login and navigate to change password with same current password and weak new password field', function () {
    signin.login_valid_email_password_credentails(userData.email, userData.password);
    changepass.weak_changePassword_validation(userData.password, userData.Invalid_password);

  });
   it('Testcase- ST15 login and navigate to change password with current password and new password field do not match', function () {
    signin.login_valid_email_password_credentails(userData.email, userData.password);
    changepass.passwordNotMatched_changePassword_validation(userData.password, userData.not_match_password,userData.confirm_password);

  });
   it.only('ST16 Change password successfully and validate', function () {
    signin.login_valid_email_password_credentails(userData.email, userData.password);
    changepass.Change_password_successfully_validate(userData.password, userData.not_match_password, userData.not_match_password);
   
  });

  after(() => {
    // Reset back to original password after all tests
    cy.resetPasswordToDefault();
  });
});

