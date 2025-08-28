import { validationMessages } from "../constant/auth/signin";

export class change_passpage {
  elements = {
    // Navigation Locators
    profile_bar: () => cy.get("div[class='block truncate mt-0.5']"),
    changePassword_option: () => cy.contains('button', 'Change Password'),
    

    // Form titles
    form_title_changePassword: () => cy.contains('h3', 'Change Password'),
    title_current_password: () => cy.get("label[for='currentPassword']"),
    title_new_password: () => cy.get("label[for='newPassword']"),
    title_confirm_passowrd: () => cy.get("label[for='confirmPassword']"),

    // Buttons
    changePassword_button: () => cy.contains('span', 'Change Password'),
    signout_button : () => cy.contains('button', 'Sign out'),
 

    // Input locators
    input_current_password: () => cy.get("#currentPassword"),
    input_new_password: () => cy.get("#newPassword"),
    input_confirm_password: () => cy.get("#confirmPassword"),

    // Error messages
    errorMessage_current_password: () => cy.contains('span.font-medium', validationMessages.changePassword.current_pass_req),
    errorMessage_new_password: () => cy.contains('span.font-medium', validationMessages.changePassword.new_pass_req),
    errorMessage_confirm_password: () => cy.contains('span.font-medium', validationMessages.changePassword.confirm_pass_req),

    errorMessage_same_password: () => cy.contains('span.font-medium', validationMessages.changePassword.same_password),
    erroMessage_weak_password: () => cy.contains('span.font-medium', validationMessages.changePassword.new_pass_validation),
    erroMessage_new_password_notMatch: () => cy.contains('span.font-medium', validationMessages.changePassword.confirm_newPass_notMatch),

    // Success message
    changePassword_success: () => cy.get('.Toastify')
    
  };

  // ✅ Validate blank field error messages
  changePassword_blank_field() {
    this.elements.profile_bar().click({ force: true });
    this.elements.changePassword_option().click({ force: true });

    // Validate Titles
    this.elements.form_title_changePassword()
      .should('contain.text', validationMessages.changePassword.changePassword_form_title);
    this.elements.title_current_password()
      .should('contain.text', validationMessages.changePassword.currentPassword_title);
    this.elements.title_new_password()
      .should('contain.text', validationMessages.changePassword.newPassword_title);
    this.elements.title_confirm_passowrd()
      .should('contain.text', validationMessages.changePassword.confirmPassword_title);

    // Click Change Password without filling
    this.elements.changePassword_button().click({ force: true });

    // Validate Required Field Messages
    this.elements.errorMessage_current_password().should('contain.text', validationMessages.changePassword.current_pass_req);
    this.elements.errorMessage_new_password().should('contain.text', validationMessages.changePassword.new_pass_req);
    this.elements.errorMessage_confirm_password().should('contain.text', validationMessages.changePassword.confirm_pass_req);
  }

    Navigate_to_change_password(){
    this.elements.profile_bar().click({ force: true });
    this.elements.changePassword_option().click({ force: true });

    }


  // ✅ Same password validation
  same_changePassword_validation(password) {
    this.Navigate_to_change_password();
    this.elements.input_current_password().type(password);
    this.elements.input_new_password().type(password);
    this.elements.input_confirm_password().type(password);
    this.elements.changePassword_button().click({ force: true });
    this.elements.errorMessage_same_password().should('be.visible');
  }

  // ✅ Weak password validation
  weak_changePassword_validation(currentPassword, weakPassword) {
    this.Navigate_to_change_password();
    this.elements.input_current_password().type(currentPassword);
    this.elements.input_new_password().type(weakPassword);
    this.elements.input_confirm_password().type(weakPassword);
    this.elements.changePassword_button().click({ force: true });
    this.elements.erroMessage_weak_password().should('be.visible');
  }

  // ✅ Password mismatch validation
  passwordNotMatched_changePassword_validation(currentPassword, newPassword, confirmPassword) {
    this.Navigate_to_change_password();
    this.elements.input_current_password().type(currentPassword);
    this.elements.input_new_password().type(newPassword);
    this.elements.input_confirm_password().type(confirmPassword);
    this.elements.changePassword_button().click({ force: true });
    this.elements.erroMessage_new_password_notMatch().should('be.visible');
  }

  // ✅ Navigation for blank field test
  navigate_Validate_Form_blank() {
    this.changePassword_blank_field();
  }


  //Change password successfully and validate test
  Change_password_successfully_validate(currentPassword,newPassword,newpassword){
  this.Navigate_to_change_password();
  this.elements.input_current_password().type(currentPassword);
  this.elements.input_new_password().type(newPassword);
  this.elements.input_confirm_password().type(newpassword);
  this.elements.changePassword_button().click({ force: true });
  this.elements.changePassword_success().should('be.visible').and('contain.text', validationMessages.changePassword.success_changepassword);
  this.elements.profile_bar().click({ force: true });
  this.elements.signout_button().click({ force: true });

  } 

}
