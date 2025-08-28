import { signinpage } from "../e2e/pageobjects/signin";
import { demoflowpage } from "./pageobjects/demoflow";


const signin = new signinpage();
const demoflow = new demoflowpage();
let userData;

before(() => {
  cy.fixture('auth/signin').then((data) => {
    userData = data;
  });
});

describe('DEMO FLOW - Login > Resource > Event > Frequency ', () => {

  beforeEach(() => {

    cy.visit('/signin');
    cy.ignoreAllUncaughtExceptions();
    cy.activatePage('#email1');

  });

  it('ST01: Full demo flow ', () => {
    // Step 1: Verify form titles
    signin.verify_Form_Titles();

    // Step 2: Login with valid credentials
    signin.login_valid_email_password_credentails(userData.email, userData.password);

    //Step 3: Navigate to Resource module
    demoflow.navigateToResource();


    // Step 4: Customize Columns - Turn OFF all fields
    demoflow.openCustomizeColumns();
    demoflow.toggleAllFields('off');
    demoflow.saveChanges();
    demoflow.assertColumnsHidden();

    // Step 5: Customize Columns - Turn ON all fields
    demoflow.openCustomizeColumns();
    demoflow.toggleAllFields('on');
    demoflow.saveChanges();
    demoflow.assertColumnsVisible();


    //Step 6 : Resource ADD and verification
    demoflow.resource_formfill_Validations()


    // Step 6: Add Damage Assessment and verify listing along with inline edit. 
    demoflow.Navigate_Event_page_and_fillform('never');
    demoflow.Navigate_Event_page_and_fillform('on');


  });

});