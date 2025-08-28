import { signinpage } from "./pageobjects/signin";
import { demoflowpage } from "./pageobjects/demoflow";
import { demoflowpage_event } from "./pageobjects/demoflow_events";


const signin = new signinpage();
const demoflow = new demoflowpage();
const event =new demoflowpage_event();

let userData;

before(() => {
  cy.fixture('auth/signin').then((data) => {
    userData = data;
  });
});

describe('DEMO FLOW - EVENT CASES ', () => {

  beforeEach(() => {

    cy.visit('/signin');
    cy.ignoreAllUncaughtExceptions();
    cy.activatePage('#email1');

  });

  it('ST01: Login as tenant Admin and Event Crud Operations', () => {
    // Step 1: Verify form titles
    signin.verify_Form_Titles();

    // Step 2: Login with valid credentials
    signin.login_valid_email_password_credentails(userData.Admin_tenant, userData.Admin_tenant_pass);

    //Step 3: Navigate to Event and Crud Operation check
    event.Navigate_Event_page_and_Crud_operation();


  });
  it.only('ST02: Tenant Admin - Create Event and Send Callout Request (Bulk & Individual)', () => {
    
    signin.verify_Form_Titles();
    signin.login_valid_email_password_credentails(userData.Admin_tenant, userData.Admin_tenant_pass);

    //Step 3: Navigate to Event and Send Callout Request (Bulk & Individual)
    event.Send_Callout_Request_Bulk_Individual();
    event.Bulk_and_Individual_Call_out_assertion(); 


  });
   it('ST03: Tenant Admin - Create Event and check Search & Filter', () => {
  
    signin.verify_Form_Titles();
    signin.login_valid_email_password_credentails(userData.Admin_tenant, userData.Admin_tenant_pass);
    //Step 3: Navigate to Event with check Search & Filter
    event.Search_filter_cases();
   

  });
  

});
