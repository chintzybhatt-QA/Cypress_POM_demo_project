import { tenant } from "../constant/tenant";
import { generateTenantData } from "../../support/datafactory/tenant_fakedata";
import { validationMessages } from "../constant/auth/signin";

export class TenantPage {
  elements = {
    // Navigation & Buttons
    tenantButton: () => cy.contains("a.item-link.flex.items-center span.ml-2\\.5.inline", "Tenant"),
    addButton: () => cy.get("span.sm\\:inline.hidden"),
    submitButton: () => cy.get("button[type='submit']"),

    // Titles & Sections
    tenantFormTitle: () => cy.get("h2.inline-flex.items-center.2xl\\:text-lg.text-base.font-semibold"),
    companyInfoTitle: () => cy.contains('span', 'Company Info'),
    addressInfoTitle: () => cy.contains('span', 'Address Info'),
    contactPersonInfoTitle: () => cy.contains('span', 'Contact Person Info'),
    uploadLogoTitle: () => cy.contains('span', 'Upload Logo'),

    // Dynamic locators
    labelByText: (text) => cy.contains('label, span', text),
    validationErrorByText: (text) => cy.contains('span.text-danger', text),

    // Form Inputs
    companyInput: () => cy.get('#company'),
    tenantInput: () => cy.get('#tenant'),
    einInput: () => cy.get('input[name="ein"]'),

    // Dropdowns
    companyTypeInput: () => cy.get('.css-qbdosj-Input input'),
    serviceAreaDropdown: () => cy.get('.dropdown-heading-value'),
    serviceAreaSearchInput: () => cy.get('.dropdown-content'),

    // Address Autocomplete
    addressInput: () => cy.get("input[placeholder='Search Places ...']"),
    autoSuggestionFirst: () => cy.get('.autocomplete-dropdown-container .suggestion-item span').first(),

    // Contact Info
    nameInput: () => cy.get("input[id='adminInfo.name']"),
    emailInput: () => cy.get("input[id='adminInfo.email']"),
    phoneInput: () => cy.get("input[id='adminInfo.phone']"),

    // File Upload
    uploadLogoInput: () => cy.get('#agreementFiles'),
    click_CropPhoto_button: () => cy.contains('span', 'Crop Image'),
    uploadLogobutton: () => cy.contains('span', 'Upload Image'),

    //tenantcreation success message 
    Tenant_success: (message) => cy.get('.Toastify__toast-body span.capitalize', message, { timeout: 15000 })

  }
  /**
   * Navigation
   */
  navigateToTenant() {
    this.elements.tenantButton().should('be.visible').click();
  }

  clickAddButton() {
    this.elements.addButton().should('be.visible').click();
  }

  /**
   * Form Verification
   */
  verifyTenantForm() {
    this.elements.tenantFormTitle().should('contain.text', 'Add Tenant');
  }

  verifyFormSections() {
    this.elements.companyInfoTitle().should('be.visible');
    this.elements.addressInfoTitle().should('be.visible');
    this.elements.contactPersonInfoTitle().should('be.visible');
    this.elements.uploadLogoTitle().should('be.visible');
  }

  verifyFormLabels() {
    Object.values(tenant.form_titles).forEach((title) => {
      this.elements.labelByText(title).should('be.visible');
    });
  }

  verifyValidationMessages() {
    Object.values(tenant.Validations).forEach((message) => {
      cy.contains(message, { timeout: 10000 }).should('be.visible');
    });
  }


  // Submit button
  
  clickSubmitButton() {
    this.elements.submitButton().should('be.enabled').click();
  }

  tenent_success_msg (){
     // Intercept API call
    cy.intercept('POST', '**/api/v1/tenant/add-tenant').as('saveTenant');

    // Click save
    this.elements.submitButton().click();

    // Wait for API call
    cy.wait('@saveTenant').its('response.statusCode').should('eq', 201);

     // Assert using cy.contains for accuracy
    this.elements.Tenant_success(tenant.Validations.Tenant_success)
    .should('be.visible');


  }
  
   //Fill form dynamically with Faker data and action method 
   
  fillTenantForm() {
    const tenantData = generateTenantData();

    // Company Details
    this.elements.companyInput().clear().type(tenantData.companyName, { delay: 50 });
    this.elements.tenantInput().clear().type(tenantData.tenantName, { delay: 50 });
    this.elements.einInput().clear().type(tenantData.ein, { delay: 50 });

    // Company Type (React Select)
    this.elements.companyTypeInput().type(`${tenantData.companyType}{enter}`, { delay: 100 });

    // Service Area (Custom Dropdown)
    this.elements.serviceAreaDropdown().click();
    this.elements.serviceAreaSearchInput({ force: true }).should('be.visible').type(tenantData.serviceArea, { delay: 100 });
    cy.contains('span', tenantData.serviceArea).click({ force: true });
    cy.get('.flex-wrap').first().click({ force: true });




    // Address Autocomplete
    this.elements.addressInput().clear().type(tenantData.address.split(' ')[0], { force: true });
    cy.get('.autocomplete-dropdown-container .suggestion-item').should('be.visible').first().click();


    // Contact Info
    this.elements.nameInput().type(tenantData.name, { delay: 50 });
    this.elements.emailInput().clear().type(tenantData.email, { delay: 50 });
    this.elements.phoneInput().type(tenantData.phone, { delay: 50 });

    return tenantData;
  }


  uploadLogo(fileName = 'sample-logo.png') {
    // The file should exist in cypress/fixtures folder
    this.elements.uploadLogoInput().selectFile(`cypress/fixtures/tenant/upload_files/${fileName}`, { force: true });
    this.elements.click_CropPhoto_button().should('be.visible').click({ force: true });
    this.elements.uploadLogobutton().should('be.visible').click({ force: true });
  }

  
    //Complete Flow - Validation
   
  navigateAndValidateForm() {
    this.navigateToTenant();
    this.clickAddButton();
    this.verifyTenantForm();
    this.verifyFormSections();
    this.verifyFormLabels();
    this.clickSubmitButton();
    this.verifyValidationMessages();
  }

  /**
   * Complete Flow - Add Tenant
   */
  navigateAndAddTenant() {
    this.navigateToTenant();
    this.clickAddButton();
    const tenantData = this.fillTenantForm();
    this.uploadLogo();
    this.tenent_success_msg();
    return tenantData;
  }
}