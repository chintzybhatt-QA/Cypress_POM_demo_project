import { signinpage } from "../pageobjects/signin.js"
import { TenantPage } from "../pageobjects/tenant.js"

const signin = new signinpage();
const tenant = new TenantPage();

let userData;

before(() => {
  cy.fixture('auth/signin').then((data) => {
    userData = data;
  });
});

describe('signin Page', function () {
  beforeEach(() => {
    cy.fixture('auth/signin').as('userData');
    cy.visit('/signin');

  });

 it('Testcase-ST11 Login, navigate to Tenant page, and verify validation messages', function () {
    signin.login_valid_email_password_credentails(userData.email, userData.password);
    tenant.navigateAndValidateForm();
    

  });
   it('Testcase-ST12 Login, navigate to Tenant page, and add tenant', function () {
    signin.login_valid_email_password_credentails(userData.email, userData.password);
    tenant.navigateAndAddTenant();
    

  });


});