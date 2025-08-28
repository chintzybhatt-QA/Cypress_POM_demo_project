import { RESOURCE_FIELDS } from '../constant/demoflow';
import { ADD_FORM_TITLES, FORM_VALIDATIONS } from '../constant/Event'
import { generate_resource_data } from "../../support/datafactory/resource_fakedata";


const resourceData = generate_resource_data();
export class demoflowpage {

  elements = {
    // Sidebar & Navigation
    collapseSidebar: () => cy.get('span.flex.items-center.justify-center.p-1 svg', { timeout: 10000 }),
    resourceMenu: () => cy.contains('span', 'Resources', { timeout: 10000 }),
    resourceTitle: () => cy.contains('h2', 'resources', { timeout: 30000 }),

    // Customize Columns UI
    customizeColumnsButton: () => cy.contains('Customize', { timeout: 10000 }),
    applyButton: () => cy.contains('span', 'Apply'),
    columnHeader: (field) => cy.contains('.ag-header-cell-text', field),


    //resource Locators with label 
    add_button: () => cy.contains('span', 'Add'),
    save_button: () => cy.contains('span', 'Save').click(),


    // Form fields
    first_name_field: () => cy.get('input[name="firstName"]'),
    last_name_field: () => cy.get('input[name="lastName"]'),
    phone_field: () => cy.get('input[name="phone"]'),
    email_field: () => cy.get('input[name="email"]'),
    gender_field: () => cy.get(`input[name="gender"][value="${resourceData.gender}"]`),

    street_address_field: () => cy.get('input[placeholder="Enter Street Address"]'),
    autosuggestion_streetaddress: () => cy.get('.autocomplete-dropdown-container div', { timeout: 10000 }),


    job_titles_dropdown: () => cy.get('.dropdown-heading'),
    job_title_search: () => cy.get("input[placeholder='Search']"),
    jobtitle_select: () => cy.get("ul.options li span"),
    job_title_freeclick: () => cy.get('body').click(0, 0),
    team_lead_status_field: () => cy.get('input[name="teamLead"][value="Yes"]'),

    // Resource Titles
    title_firstname: () => cy.contains('span', 'First Name'),
    title_lastname: () => cy.contains('span', 'Last Name'),
    title_phone: () => cy.contains('span', 'Phone'),
    title_email: () => cy.contains('span', 'Email'),
    title_gender: () => cy.contains('span', 'Gender'),
    title_street_address: () => cy.contains('span', 'Street Address'),
    title_state: () => cy.contains('span', 'State'),
    title_city: () => cy.contains('span', 'City'),
    title_zipcode: () => cy.contains('span', 'Zip Code'),
    title_job_titles: () => cy.contains('label', 'Job Titles'),
    title_team_lead_status: () => cy.get('label[for="teamLead"] span'),


    //Inline edit locators 
    Firstname_hover: () => cy.get('[col-id="firstName"] span.break-all'),
    first_inlineEditIcon: () => cy.get('[col-id="firstName"] [id="editable-field"]'),
    inlineEditInput: () => cy.get('input.ag-cell-edit-input'),

    lastname_hover: () => cy.get('[col-id="lastName"] span.break-all').trigger('mouseover'),
    last_inlineEditIcon: () => cy.get('[col-id="lastName"] [id="editable-field"]'),

    email_hover: () => cy.get('[col-id="phone"] span.break-all').trigger('mouseover'),
    inlineEditIcon: () => cy.get('[col-id="phone"] [id="editable-field"]'),

    phone_hover: () => cy.get('[col-id="email"] span.break-all').trigger('mouseover'),
    inlineEditIcon: () => cy.get('[col-id="email"] [id="editable-field"]'),


    // Inline edit
    inlineEditIcon: (colId) => cy.get(`[col-id="${colId}"] [id="editable-field"]`),
    inlineEditInput: () => cy.get('.ag-cell.ag-cell-editing input'),

    //event_Locators
    Eventlink: () => cy.contains('span', 'Event', { timeout: 10000 }),

    Event_name: () => cy.get("input[placeholder='Enter Event']"),

    Event_effected_area_click: () => cy.get('div[class*="css-hlgwow"]').eq(2),

    // Step 2: Type the area name
    Event_effected_area_name: () => cy.get('input[placeholder="Search affected area"]'),


    // Step 3: Click the autosuggested option
    Event_effected_area_click_first: () => cy.get("label[for='area-item-0']"),
    Event_label_search: () => cy.get('input[id^="react-select"][id$="-input"]'),
    checkbox_locator: () => cy.get('input[type="checkbox"]'),
    Save_button: () => cy.contains('span', 'Save'),

    frequency_icon: () => cy.get('svg.cursor-pointer.text-primary'),

    Communication_channel: () => cy.get('input[type="checkbox"][name="communicationMode.email"]'),
    frequency_textarea: () => cy.get('textarea[name="availabilityContent"]'),
    report_every_date: () => cy.get('input[type="number"]'),
    Repeat_every_dropdwon: () => cy.get("div[class='css-1trk6m1-control'] div[class='css-1dimb5e-singleValue']"),
    Select_day_option: () => cy.contains("div", "Day"),


    // Click on HH dropdown
    Select_time_option_HH: () => cy.get(".css-hlgwow").eq(3),

    // HH_time_dropdown:()=> cy.contains('#react-select-5-input').click({ force: true }),

    Select_time_option_MM: () => cy.get(".css-hlgwow").eq(4),
    // MM_time_dropdown:() =>cy.get("cy.get('#react-select-6-input')"),

    ampmDropdown: () => cy.get(".css-hlgwow").eq(5),
    //ampm_time_dropdown:()=> cy.get('#react-select-7-input') ,

    radiobutton_never_select: () => cy.get('input[type="radio"][value="never"]').check({ force: true }),

    Radiobutton_on_select: () => cy.get('input[type="radio"][value="onDate"]').check({ force: true }),





    //Event titles
    title_Eventname: () => cy.contains('span', 'eventName'),
    title_Areas_affected: () => cy.contains('span', 'Areas affected'),


  }
  form_verification_selector = {
    first_name_assert: '[col-id="firstName"] span.break-all',
    last_name_assert: '[col-id="lastName"] span.break-all',
    phone_assert: '[col-id="phone"] span.break-all',
    email_assert: '[col-id="email"] span.break-all',
    gender_assert: '[col-id="gender"] span.break-all'
  };

  Navigate_Event_page_and_fillform(endType = 'never') {
    const eventData = generate_resource_data();
    this.elements.collapseSidebar().click();
    cy.wait(5000);
    this.elements.Eventlink({ timeout: 10000 }).click();
    cy.wait(15000);
    this.elements.add_button({ timeout: 10000 }).click();

    this.elements.Event_name().type(eventData.topic);

    this.elements.Event_effected_area_click({ timeout: 10000 }).click({ force: true });


    this.elements.Event_effected_area_name().type(eventData.city, { force: true });
    this.elements.Event_effected_area_click_first().click({ force: true });


    this.elements.save_button().should('be.visible').click({ force: true });

    cy.wait(5000);
    this.elements.frequency_icon().first().should('be.visible').click({ force: true });
    cy.wait(5000);
    // this.elements.Communication_channel().click();
    this.elements.frequency_textarea().clear().type('Availability Request Content');
    this.elements.report_every_date().type('10');
    this.elements.Repeat_every_dropdwon().click({ force: true });
    this.elements.Select_day_option().should('be.visible').click({ force: true });



    // 🔁 Use time from faker
    /// HH
    this.elements.Select_time_option_HH().click({ force: true }); // Opens the dropdown
    cy.get('div[id^="react-select"][id$="-listbox"]') // wait for dropdown list
      .should('be.visible')
      .contains(eventData.time.hh) // find the visible text inside dropdown
      .click({ force: true });
    cy.wait(5000);
    // MM
    this.elements.Select_time_option_MM().click({ force: true }); // Opens MM dropdown
    cy.get('div[id^="react-select"][id$="-listbox"]') // wait for dropdown list
      .should('be.visible')
      .contains(eventData.time.hh) // find the visible text inside dropdown
      .click({ force: true });
    cy.wait(5000);

    // AM/PM
    this.elements.ampmDropdown()
      .invoke('text')
      .then((currentValue) => {
        const targetValue = eventData.time.period.toUpperCase(); // "AM" or "PM"

        if (!currentValue.includes(targetValue)) {
          // Only click dropdown and select if change is needed
          this.elements.ampmDropdown().click({ force: true });

          const index = targetValue === 'AM' ? 0 : 1;

          cy.get(`div[id$="-option-${index}"]`)
            .scrollIntoView()
            .should('be.visible')
            .click({ force: true });

          cy.wait(3000); // Optional delay if UI takes time to update
        } else {
          cy.log(`AM/PM already set to ${targetValue}, skipping change`);
        }
      });

    // --- Ends logic ---
    if (endType === 'never') {
      cy.get('input[type="radio"][value="never"]').check({ force: true });

    } else if (endType === 'on') {

      // Step 1: Select the "onDate" radio button
      cy.get('input[type="radio"][value="onDate"]')
        .should('exist')
        .check({ force: true });

      // Step 2: Open date picker
      cy.get('input[placeholder="Select date"]')
        .should('be.visible')
        .click({ force: true });

      // Step 3: Wait for calendar to load (optional, based on UI)
      cy.wait(1000); // Adjust/remove if not needed

      const daysToAdd = 2;
      const today = new Date();
      const targetDate = new Date();
      targetDate.setDate(today.getDate() + daysToAdd);

      const targetDay = targetDate.getDate();
      const targetMonth = targetDate.getMonth();
      const currentMonth = today.getMonth();

      // Open the calendar
      cy.get('input[placeholder="Select date"]').click({ force: true });

      // Step 1: If in the next month, click the arrow
      if (targetMonth !== currentMonth) {
        cy.get('button.view-switch').eq(2).click({ force: true }); // Click right arrow
      }

      // Step 2: Select the correct date button (visible, enabled, correct day)
      cy.get('button')
        .filter(':not([disabled])') // Remove disabled ones
        .filter(':visible')         // Only visible buttons
        .filter((i, el) => el.innerText.trim() === `${targetDay}`) // Match the day text
        .first()
        .should('exist')
        .click({ force: true });
    }
    this.elements.Save_button().click();

  }

  Inline_edit_fields() {
    const updatedData = generate_resource_data();

    cy.wait(3000); // Wait for grid to be stable

    const fields = [
      { colId: 'firstName', newValue: updatedData.firstName },
      { colId: 'lastName', newValue: updatedData.lastName },
      { colId: 'phone', newValue: updatedData.phone },
      { colId: 'email', newValue: updatedData.email.toLowerCase() },
      { colId: 'gender', newValue: updatedData.gender },
      // { colId: 'streetAddress', newValue: updatedData.streetAddress },
    ];

    fields.forEach((field) => {
      cy.log(`Editing field: ${field.colId}`);

      cy.get(`[col-id="${field.colId}"]`).first().trigger('mouseover', { force: true });

      cy.get('.ag-center-cols-container .ag-row')
        .first()
        .find(`[col-id="${field.colId}"] [id="editable-field"]`)
        .invoke('attr', 'style', 'visibility: visible')
        .click({ force: true });

      const firstRow = cy.get('.ag-center-cols-container .ag-row').first();

      firstRow.then(($row) => {
        if (field.colId === 'gender') {
          cy.wrap($row)
            .find('select')
            .should('be.visible')
            .select(field.newValue, { force: true });

          //Street address logic 
        } else if (field.colId === 'streetAddress') {
          cy.log('Handling Street Address auto-suggestion input');

          const firstWord = field.newValue.split(' ')[0];
          cy.get('.location-search-input input[type="text"]')
            .clear({ force: true })
            .type(firstWord, { force: true });

          cy.wait(3000);

          cy.get('div[role="listbox"] div')
            .should('be.visible')
            .within(() => {
              // Step 3: Click the first suggestion
              cy.get('div').first().click({ force: true });
            });

          cy.wait(3000);

          // Save and confirm in dialog
          cy.get('div[role="dialog"]', { timeout: 10000 })
            .find('button span')
            .contains(/^Yes$/)
            .scrollIntoView()
            .should('be.visible')
            .click({ force: true });


          cy.get('div[role="dialog"]', { timeout: 10000 })
            .find('button span')
            .contains(/^Yes$/)
            .scrollIntoView()
            .should('be.visible')
            .click({ force: true });

        } else {
          cy.wrap($row)
            .find('input')
            .should('be.visible')
            .clear({ force: true })
            .type(field.newValue, { force: true });
        }
      });

      // Click outside to save
      cy.get('.ag-center-cols-container').click('topLeft', { force: true });

      // Confirm popup for phone/email
      if (field.colId === 'phone' || field.colId === 'email') {
        cy.get('div[role="dialog"]', { timeout: 10000 })
          .find('button span')
          .contains(/^Yes$/)
          .scrollIntoView()
          .should('be.visible')
          .click({ force: true });
      }

      const expectedValue =
        field.colId === 'phone'
          ? `(${field.newValue.slice(0, 3)}) ${field.newValue.slice(3, 6)}-${field.newValue.slice(6)}`
          : field.newValue;

      cy.get('.ag-center-cols-container .ag-row')
        .first()
        .find(`[col-id="${field.colId}"] span.break-all`, { timeout: 10000 })
        .should('contain.text', expectedValue);
    });
  }

  Resource_Assert_after_add() {

    // ✅ Wait for first row to appear after save
    cy.get('.ag-center-cols-container .ag-row', { timeout: 20000 })
      .should('have.length.greaterThan', 0);

    // ✅ Work on the first row (most recent record)
    cy.get('.ag-center-cols-container .ag-row').first().within(() => {

      // First Name
      cy.get(this.form_verification_selector.first_name_assert)
        .should('contain.text', resourceData.firstName);

      // Last Name
      cy.get(this.form_verification_selector.last_name_assert)
        .should('contain.text', resourceData.lastName);

      // Phone
      cy.get(this.form_verification_selector.phone_assert)
        .should('contain.text', `(${resourceData.phone.slice(0, 3)}) ${resourceData.phone.slice(3, 6)}-${resourceData.phone.slice(6)}`);

      // Email (Case Insensitive)
      cy.get('[col-id="email"] span.break-all').invoke('text').then((actualEmail) => {
        expect(actualEmail.trim().toLowerCase()).to.eq(resourceData.email.toLowerCase());
      });
    });
  }



  // ✅ Navigate to Resource Page
  navigateToResource() {
    this.elements.collapseSidebar().should('be.visible').click({ force: true });
    this.elements.resourceMenu().should('be.visible').click({ force: true });
    this.elements.resourceTitle().should('be.visible').and('contain.text', 'resources');
  }

  // ✅ Open Customize Columns Modal

  openCustomizeColumns() {
    this.elements.customizeColumnsButton().should('be.visible').click();

  }


  // ✅ Toggle all fields ON or OFF
  toggleAllFields(state) {

    cy.get('div.flex.items-start').each(($field) => {
      const label = $field.text().trim();

      cy.wrap($field)
        .find('[data-testid="flowbite-toggleswitch-toggle"]')
        .then(($toggle) => {
          const isOn = $toggle.hasClass('bg-primary'); // Detect ON state
          if ((state === 'off' && isOn) || (state === 'on' && !isOn)) {
            cy.wrap($toggle).click({ force: true });
            cy.log(`Toggled: ${label} → ${state}`);
          }
        });
    });
  }

  // ✅ Save changes
  saveChanges() {
    this.elements.applyButton().should('be.visible').click({ force: true });
  }

  // ✅ Wait for grid update after Apply
  waitForGridUpdate() {
    cy.intercept('GET', '**/api/v1/resources-v2*').as('gridData');
    cy.wait('@gridData', { timeout: 20000 });
  }

  // ✅ Assert all RESOURCE_FIELDS are visible
  assertColumnsVisible() {
    this.waitForGridUpdate();

    cy.get('.ag-header-cell', { timeout: 20000 }).should('have.length.greaterThan', 0);

    cy.get('.ag-body-horizontal-scroll-viewport')
      .scrollTo('right').wait(500)
      .scrollTo('left').wait(500);

    cy.get('.ag-header-cell', { timeout: 20000 }).then(($cells) => {
      const visibleColumns = [];
      $cells.each((index, cell) => {
        const textEl = cell.querySelector('.ag-header-cell-text');
        if (textEl && textEl.innerText.trim().length > 0) {
          visibleColumns.push(textEl.innerText.trim());
        }
      });

      cy.log('Visible Columns:', visibleColumns);

      expect(visibleColumns.length, 'Columns should be rendered').to.be.greaterThan(0);
      expect(visibleColumns).to.include.members(RESOURCE_FIELDS);
    });
  }

  // ✅ Assert all RESOURCE_FIELDS are hidden
  assertColumnsHidden() {
    this.waitForGridUpdate();

    cy.get('.ag-header-cell', { timeout: 20000 })
      .should('have.length.greaterThan', 0);

    cy.get('.ag-header-cell').then(($cells) => {
      const visibleColumns = [];
      $cells.each((index, cell) => {
        const textEl = cell.querySelector('.ag-header-cell-text');
        const isHidden = cell.classList.contains('ag-header-parent-hidden');
        if (textEl && !isHidden) {
          visibleColumns.push(textEl.innerText.trim());
        }
      });

      cy.log('Visible Columns:', visibleColumns);

      // ✅ Assert each RESOURCE_FIELDS column is not present
      RESOURCE_FIELDS.forEach((field) => {
        expect(visibleColumns, `Column "${field}" should be hidden`).to.not.include(field);
      });
    });
  }
  add_resource_button() {
    this.elements.add_button().click()
  }

  Resource_Titles_check() {
    this.elements.title_firstname().should('be.visible');
    this.elements.title_lastname().should('be.visible');
    this.elements.title_phone().should('be.visible');
    this.elements.title_email().should('be.visible');
    this.elements.title_gender().should('be.visible');
    this.elements.title_street_address().should('be.visible');
    this.elements.title_state().should('be.visible');
    this.elements.title_city().should('be.visible');
    this.elements.title_zipcode().should('be.visible');
    this.elements.title_job_titles().should('be.visible');
    this.elements.title_team_lead_status().contains('Team Lead Status').scrollIntoView().should('be.visible');
  }



  // ✅ Method to fill form dynamically
  fillResourceForm() {

    this.elements.first_name_field().should('be.visible').type(resourceData.firstName);
    this.elements.last_name_field().should('be.visible').type(resourceData.lastName);
    this.elements.phone_field().should('be.visible').type(resourceData.phone);
    this.elements.email_field().should('be.visible').type(resourceData.email);
    this.elements.gender_field().should('be.visible').click({ force: true });

    const firstWord = resourceData.streetAddress.split(' ')[0]; // Extract before typing
    this.elements.street_address_field().should('be.visible').type(firstWord, { force: true });
    this.elements.autosuggestion_streetaddress().should('have.length.greaterThan', 1).and('not.contain.text', 'Loading');
    this.elements.autosuggestion_streetaddress().first().click();



    // ✅ Job Titles Dropdown (Dynamic Selection)
    this.elements.job_titles_dropdown().should('be.visible').click();
    this.elements.job_title_search().should('be.visible').type(resourceData.jobTitles);
    this.elements.jobtitle_select().contains(resourceData.jobTitles).click({ force: true });
    this.elements.job_title_freeclick().click(0, 0); // Click outside to close dropdown


    this.elements.job_title_freeclick().click();

    this.elements.team_lead_status_field().should('be.visible').click({ force: true });

    this.elements.save_button().click();

  }

  // ✅ Resource
  resource_formfill_Validations() {
    this.add_resource_button();
    this.Resource_Titles_check();
    this.fillResourceForm();
    this.Resource_Assert_after_add();
    this.Inline_edit_fields();


  }
}
