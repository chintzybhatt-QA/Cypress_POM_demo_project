import { RESOURCE_FIELDS } from '../constant/demoflow';
import { ADD_FORM_TITLES, FORM_VALIDATIONS } from '../constant/Event'
import { generate_resource_data } from "../../support/datafactory/resource_fakedata";

const eventData = generate_resource_data();

export class demoflowpage_event {
  elements = {
    // Sidebar & Navigation
    collapseSidebar: () => cy.get('span.flex.items-center.justify-center.p-1 svg', { timeout: 10000 }),
    resourceMenu: () => cy.contains('span', 'Resources', { timeout: 10000 }),
    resourceTitle: () => cy.contains('h2', 'resources', { timeout: 30000 }),

    // ====================
    // Inline Edit Locators
    // ====================
    Firstname_hover: () => cy.get('[col-id="firstName"] span.break-all'),
    first_inlineEditIcon: () => cy.get('[col-id="firstName"] [id="editable-field"]'),
    inlineEditInput: () => cy.get('input.ag-cell-edit-input'),

    lastname_hover: () => cy.get('[col-id="lastName"] span.break-all').trigger('mouseover'),
    last_inlineEditIcon: () => cy.get('[col-id="lastName"] [id="editable-field"]'),

    email_hover: () => cy.get('[col-id="phone"] span.break-all').trigger('mouseover'),
    inlineEditIcon: () => cy.get('[col-id="phone"] [id="editable-field"]'),

    phone_hover: () => cy.get('[col-id="email"] span.break-all').trigger('mouseover'),

    // Generic Inline Edit Access
    inlineEditIcon: (colId) => cy.get(`[col-id="${colId}"] [id="editable-field"]`),
    inlineEditInputActive: () => cy.get('.ag-cell.ag-cell-editing input'),

    // ====================
    // Event Page Locators
    // ====================
    Eventlink: () => cy.contains('span', 'Event', { timeout: 10000 }),
    Event_name: () => cy.get("input[placeholder='Enter Event']"),

    // Affected Area Fields - Add flow
    Event_effected_area_click: () => cy.get('div[class*="css-hlgwow"]').eq(2),
    Event_effected_area_name: () => cy.get('input[placeholder="Search affected area"]'),
    Event_effected_area_click_first: () => cy.get("label[for='area-item-0']"),

    // Affected Area Fields - Edit flow
    Event_effected_area_click_on_edit: () => cy.get('div[class*="css-1q89lee"]').eq(2),

    // Label search for other fields
    Event_label_search: () => cy.get('input[id^="react-select"][id$="-input"]'),

    // Action Buttons
    add_button: () => cy.contains('span', 'Add'),
    Save_button: () => cy.contains('span', 'Save'),
    Update_button: () => cy.contains('button', 'Update'),
    close_button: () => cy.contains('button', 'Close'),
    View_log_button: () => cy.get('button.list-action-item'),

    // Event Actions (Edit, View, Delete)
    dots_icon_edit: () => cy.get("div.right span.cursor-pointer svg"),
    Edit_button: () => cy.contains('button', 'Edit'),
    View_button: () => cy.contains('button', 'View'),
    Delete_event: () => cy.contains('button', 'Delete'),
    Delete_event_yes: () => cy.get('div[role="dialog"]', { timeout: 10000 }),

    // Assertions on View Event Details
    Assert_Event_Name: () => cy.contains('label', 'Event Name'),
    Assert_Effected_Area: () => cy.contains('label', 'Area Affected'),

    // Section Titles
    title_Eventname: () => cy.contains('span', 'eventName'),
    title_Areas_affected: () => cy.contains('span', 'Areas affected'),

    // Callout page Locators 
    Action_button: () => cy.contains('button', 'Actions'),
    send_request_button: () => cy.contains('button.list-action-item', 'Send Request'),
    send_request_popup_send: () => cy.contains('span', 'Send'),
    logDialog: () => cy.get('.relative[role="dialog"]'),

    // Search & filter with Assertion 
    search_label: () => cy.get('.css-13cymwt-control'),
    Search_exact_label: () => cy.get('input[aria-autocomplete="list"]'),
    cross_icon: () => cy.get('.css-1wy0on6 .css-15lsz6c-indicatorContainer'),
  }

  // ================================
  // Form Verification Selectors (Assertions)
  // ================================
  form_verification_selector = {
    first_name_assert: '[col-id="firstName"] span.break-all',
    last_name_assert: '[col-id="lastName"] span.break-all',
    phone_assert: '[col-id="phone"] span.break-all',
    email_assert: '[col-id="email"] span.break-all',
    gender_assert: '[col-id="gender"] span.break-all',
  }

  // ============================================================================
  // HELPER FUNCTIONS FOR CST TIMEZONE HANDLING (Moved to class level)
  // ============================================================================

  /**
   * Parse timestamp string as CST timezone
   */
  parseTimestampAsCST(timestampStr) {
    if (!timestampStr) return new Date(NaN);

    const cleanStr = timestampStr.replace(/\s+CST\s*$/i, '').trim();
    const date = new Date(cleanStr);

    if (isNaN(date.getTime())) {
      cy.log(`❌ Failed to parse timestamp: ${timestampStr}`);
      return new Date(NaN);
    }

    const cstOffset = this.getCSTOffset(date);
    const localOffset = date.getTimezoneOffset();
    const offsetDiff = (localOffset - cstOffset) * 60000;

    return new Date(date.getTime() + offsetDiff);
  }

  /**
   * Get CST offset in minutes (considering DST)
   */
  getCSTOffset(date) {
    const tempDate = new Date(date.toLocaleString("en-US", { timeZone: "America/Chicago" }));
    const tempUTC = new Date(tempDate.toISOString());
    const offset = (tempUTC.getTime() - new Date(date.toISOString()).getTime()) / 60000;

    return offset > 300 ? 360 : 300; // 360 for CST (-6), 300 for CDT (-5)
  }

  /**
   * Enhanced formatToCST method with better timezone handling
   */
  formatToCST(date) {
    if (!(date instanceof Date) || isNaN(date.getTime())) {
      cy.log('❌ Invalid date provided to formatToCST');
      return 'Invalid Date';
    }

    try {
      const options = {
        timeZone: 'America/Chicago',
        month: '2-digit',
        day: '2-digit',
        year: 'numeric',
        hour: '2-digit',
        minute: '2-digit',
        hour12: true
      };

      const formatter = new Intl.DateTimeFormat('en-US', options);
      const parts = formatter.formatToParts(date);

      const partsMap = {};
      parts.forEach(part => {
        partsMap[part.type] = part.value;
      });

      return `${partsMap.month}/${partsMap.day}/${partsMap.year} ${partsMap.hour}:${partsMap.minute} ${partsMap.dayPeriod}`;
    } catch (error) {
      cy.log(`❌ Error formatting date to CST: ${error.message}`);
      return 'Format Error';
    }
  }

  /**
   * Convert UTC timestamp to CST display format
   */
  convertUTCToCST(utcTimestamp) {
    const utcDate = new Date(utcTimestamp);
    return this.formatToCST(utcDate);
  }

  /**
   * Get current timestamp in CST
   */
  getCurrentCSTimestamp() {
    const now = new Date();
    return this.formatToCST(now);
  }

  // ============================================================================
  // MAIN CLASS METHODS
  // ============================================================================

  Search_filter_cases() {
    const searchdata = generate_resource_data();

    this.elements.collapseSidebar().click();
    cy.wait(5000);
    this.elements.Eventlink({ timeout: 10000 }).click();
    cy.wait(5000);

    const pauseStep = (time = 1000) => cy.wait(time);

    // Step 3: Add Event
    this.elements.add_button().should('be.visible').click();
    pauseStep(1000);

    this.elements.Event_name().should('be.visible').type(searchdata.topic, { delay: 100 });
    pauseStep(500);

    this.elements.Event_effected_area_click({ timeout: 10000 }).should('be.visible').click({ force: true });
    pauseStep(500);

    this.elements.Event_effected_area_name().should('be.visible').type(searchdata.city, { force: true, delay: 100 });
    pauseStep(500);

    this.elements.Event_effected_area_click_first().first().should('be.visible').click({ force: true });
    pauseStep(500);

    this.elements.Save_button().should('be.visible').click({ force: true });
    pauseStep(2000);

    // Step 4: Open Availability tab inside event card
    cy.contains('h3', searchdata.topic)
      .should('be.visible')
      .closest('.event')
      .find('.category-box')
      .filter((_, el) => {
        return Cypress.$(el).find('.title.font-bold').text().trim() === 'Damage Assessment';
      })
      .find('span.text-primary.cursor-pointer')
      .contains('Availability')
      .click({ force: true });
    pauseStep(5000);

    // Search by first name 
    this.elements.search_label().click({ force: true })
    this.elements.Search_exact_label().type(`${searchdata.search.search_Firstname}{enter}`);
    cy.get('div #name_inline').should('contain.text', searchdata.search.search_Firstname);

    // Search by last name 
    this.elements.cross_icon().should('be.visible').click({ force: true });
    cy.wait(3000);
    this.elements.Search_exact_label().click({ force: true }).type(`${searchdata.search.search_lastname}{enter}`);
    cy.get('div #name_inline').should('contain.text', searchdata.search.search_lastname);

    // Search by First & Last Name
    this.elements.cross_icon().should('be.visible').click({ force: true });
    pauseStep(3000);
    this.elements.Search_exact_label().click({ force: true }).type(`${searchdata.search.search_first_last_name}{enter}`);
    pauseStep(1500);
    cy.get('div #name_inline').should('contain.text', searchdata.search.search_first_last_name);

    // Search by First & Last Name multiple 
    this.elements.cross_icon().should('be.visible').click({ force: true });
    pauseStep(3000);
    this.elements.Search_exact_label().click({ force: true }).type(`${searchdata.search.search_multiple_data_name}{enter}`);
    pauseStep(1500);
    const names = searchdata.search.search_multiple_data_name.split(',');

    cy.get('table tbody tr span')
      .then($elements => {
        const allTexts = [...$elements].map(el => el.innerText.trim());

        names.forEach(name => {
          const trimmedName = name.trim();
          const matched = allTexts.some(text => text.startsWith(trimmedName));
          expect(matched, `Name "${trimmedName}" should be present`).to.be.true;
        });
      });

    // Continue with other search cases...
    // (Rest of your search logic remains the same)
  }

  Navigate_Event_page_and_Crud_operation() {
    this.elements.collapseSidebar().click();
    cy.wait(5000);
    this.elements.Eventlink({ timeout: 10000 }).click();
    cy.wait(5000);

    //ADD Event 
    const addEventData = generate_resource_data();
    this.elements.add_button().click();

    this.elements.Event_name().type(addEventData.topic);
    this.elements.Event_effected_area_click({ timeout: 10000 }).click({ force: true });
    this.elements.Event_effected_area_name().type(addEventData.city, { force: true });
    this.elements.Event_effected_area_click_first().first().click({ force: true });
    this.elements.Save_button().should('be.visible').click({ force: true });

    cy.wait(10000);
    this.elements.dots_icon_edit().should('be.visible').eq(1).click({ force: true });
    this.elements.View_button().click({ force: true });
    this.elements.Assert_Event_Name().parent().find('div.mt-1.text-gray-700').should('have.text', addEventData.topic);
    this.elements.Assert_Effected_Area().parent().find('div.mt-1.text-gray-700 span').should('contain.text', addEventData.city);
    this.elements.close_button().click();

    cy.wait(5000);

    //Edit Event
    const editEventData = generate_resource_data();
    this.elements.dots_icon_edit().eq(1).click({ force: true });
    this.elements.Edit_button().click();
    this.elements.Event_name().clear().type(editEventData.topic);
    this.elements.Event_effected_area_click_on_edit({ timeout: 10000 }).click({ force: true });
    this.elements.Event_effected_area_name().type(editEventData.city, { force: true });
    this.elements.Event_effected_area_click_first().first().click({ force: true });
    this.elements.Update_button().click({ force: true });
    cy.wait(10000);

    this.elements.dots_icon_edit().eq(1).should('be.visible').click({ force: true });
    this.elements.View_button().click({ force: true });
    this.elements.Assert_Event_Name().parent().find('div.mt-1.text-gray-700').should('have.text', editEventData.topic);
    this.elements.Assert_Effected_Area().parent().find('div.mt-1.text-gray-700 span').should('contain.text', editEventData.city);
    this.elements.close_button().click();

    //delete Event
    this.elements.dots_icon_edit().eq(1).click({ force: true });
    this.elements.Delete_event().click({ force: true });
    this.elements.Delete_event_yes().find('button span')
      .contains(/^Yes$/)
      .scrollIntoView()
      .should('be.visible')
      .click({ force: true });
  }

  Send_Callout_Request_Bulk_Individual() {
    const calloutEventData = generate_resource_data();

    const pauseStep = (time = 1000) => cy.wait(time);

    // Step 1: Collapse Sidebar
    this.elements.collapseSidebar().should('be.visible').click();
    pauseStep(2000);

    // Step 2: Click on Event link
    this.elements.Eventlink({ timeout: 10000 }).should('be.visible').click();
    pauseStep(2000);

    // Step 3: Add Event
    this.elements.add_button().should('be.visible').click();
    pauseStep(1000);

    this.elements.Event_name().should('be.visible').type(calloutEventData.topic, { delay: 100 });
    pauseStep(500);

    this.elements.Event_effected_area_click({ timeout: 10000 }).should('be.visible').click({ force: true });
    pauseStep(500);

    this.elements.Event_effected_area_name().should('be.visible').type(calloutEventData.city, { force: true, delay: 100 });
    pauseStep(500);

    this.elements.Event_effected_area_click_first().first().should('be.visible').click({ force: true });
    pauseStep(500);

    this.elements.Save_button().should('be.visible').click({ force: true });
    pauseStep(2000);

    // Step 4: Open Availability tab inside event card
    cy.contains('h3', calloutEventData.topic)
      .should('be.visible')
      .closest('.event')
      .find('.category-box')
      .filter((_, el) => {
        return Cypress.$(el).find('.title.font-bold').text().trim() === 'Damage Assessment';
      })
      .find('span.text-primary.cursor-pointer')
      .contains('Availability')
      .click({ force: true });
    pauseStep(2000);

    // Step 5: Bulk Send - Select first 5 checkboxes
    const initialCounts = [];
    const indexesToClick = [0, 1, 2, 3, 4];
    let communicationColIndex = -1;

    cy.wait(5000);
    cy.reload();



    // Get column index first
    cy.get('table thead tr th', { timeout: 15000 }).should('be.visible').each(($th, index) => {
      const text = $th.text().trim();
      if (text.includes('Communication')) {
        communicationColIndex = index;
      }
    }).then(() => {
      cy.log(`📊 Communication column index: ${communicationColIndex}`);

      // Ensure we have valid table rows before proceeding
      cy.get('table tbody tr', { timeout: 15000 })
        .should('exist')
        .should('have.length.greaterThan', 0)
        .then(() => {
          cy.log('✅ Table rows are available, proceeding with bulk selection');

          // Process each row for bulk selection
          cy.wrap(indexesToClick).each((rowIndex, i) => {
            cy.get('table tbody tr', { timeout: 10000 }).eq(rowIndex).should('be.visible').within(() => {
              // Get communication count
              cy.get('td').eq(communicationColIndex).then($td => {
                const countSpan = $td.find('span');
                const count = countSpan.length > 0 ? parseInt(countSpan.text().trim(), 10) : 0;
                initialCounts.push(count);
                cy.log(`Row ${rowIndex}: Initial count = ${count}`);

                // Click checkbox for bulk send
                cy.get('input[type="checkbox"]:visible').first().should('exist').click({ force: true });
                cy.log(`✅ Checkbox clicked for row ${rowIndex}`);
              });
            });
          });
        });
    });

    // Step 6: Click Actions button
    this.elements.Action_button().should('be.visible').click({ force: true });
    pauseStep(1000);

    // Step 7: Click Send Request
    this.elements.send_request_button().should('be.visible').click({ force: true });
    pauseStep(5000);

    // Step 8: Popup confirmation
    this.elements.send_request_popup_send().should('be.visible').click({ force: true });
    pauseStep(3000);

    // Check if count incremented
    cy.wait(5000);

    // Re-verify table exists before checking updates
    cy.get('table tbody tr', { timeout: 10000 }).should('exist').should('have.length.greaterThan', 0).then(() => {
      cy.wrap(indexesToClick).each((rowIndex, i) => {
        cy.get('table tbody tr').eq(rowIndex).should('be.visible').within(() => {
          cy.get('td').eq(communicationColIndex).then($td => {
            const countSpan = $td.find('span');
            const newCount = countSpan.length > 0 ? parseInt(countSpan.text().trim(), 10) : 0;
            expect(newCount).to.equal(initialCounts[i] + 1,
              `Row ${rowIndex}: Expected ${initialCounts[i] + 1}, got ${newCount}`);
            cy.log(`✅ Row ${rowIndex}: Count updated from ${initialCounts[i]} to ${newCount}`);
          });
        });
      });
    });

    // Individual Send Request logic
    const rowsToProcess = 3;

    cy.wrap(Array.from({ length: rowsToProcess })).each((_, index) => {
      cy.get('td')
        .contains('Not Sent')
        .parents('tr')
        .eq(0)
        .then(($row) => {
          cy.wrap($row)
            .find('td:last-child span[aria-haspopup="menu"]')
            .click({ force: true });
          pauseStep(3000);

          cy.contains('button.list-action-item', 'Send Request')
            .should('be.visible')
            .click({ force: true });
          pauseStep(5000);

          cy.get('span')
            .contains('Send')
            .should('be.visible')
            .click({ force: true });
          pauseStep(3000);

          cy.wait(3000);
        });
    });
  }

  Bulk_and_Individual_Call_out_assertion() {
   const pauseStep = (time = 1000) => cy.wait(time);
  const indexesToCheck = [0, 1, 2, 3, 4];
  let sentByText = '';
  let bulkSentTimestamp = '';
  const processedRows = [];

  this.elements.collapseSidebar().click({ force: true });

  // STEP 1: Capture "Sent By"
  cy.get('div.text-xs.max-w-40.block span.font-semibold').invoke('text').then(text => {
    sentByText = text.trim();
    cy.log(`📝 Captured Sent By: ${sentByText}`);
  });

  // STEP 2: Get column indices
  cy.get('table thead tr th').should('exist').then($headers => {
    let communicationColIndex = -1;
    let statusColIndex = -1;
    let resourceNameColIndex = -1;
    let emailColIndex = -1;

    $headers.each((index, th) => {
      const text = Cypress.$(th).text().trim();
      if (text.includes('Communication')) communicationColIndex = index;
      if (text.includes('Status')) statusColIndex = index;
      if (text.includes('Resource Name')) resourceNameColIndex = index;
      if (text.includes('Email')) emailColIndex = index;
    });

    // STEP 3: Collect initial data
    const initialData = [];
    cy.wrap(indexesToCheck).each((rowIndex) => {
      cy.get('table tbody tr').eq(rowIndex).within(() => {
        cy.get('td').eq(communicationColIndex).invoke('text').then(commText => {
          const count = parseInt(commText.trim(), 10) || 0;
          cy.get('td').eq(statusColIndex).invoke('text').then(statusText => {
            const status = statusText.trim();
            cy.get('td').eq(resourceNameColIndex).invoke('text').then(resourceName => {
              cy.get('td').eq(emailColIndex).invoke('text').then(email => {
                initialData[rowIndex] = {
                  count,
                  status,
                  resourceName: resourceName.trim(),
                  email: email.trim()
                };
                processedRows.push({
                  index: rowIndex,
                  resourceName: resourceName.trim(),
                  email: email.trim(),
                  type: 'bulk'
                });
              });
            });
          });
        });
      });
    }).then(() => {

      // STEP 4: BULK Send Request
      pauseStep(3000);
      this.elements.Action_button().should('be.visible').click({ force: true });
      pauseStep(1000);
      this.elements.send_request_button().should('be.visible').click({ force: true });
      pauseStep(3000);
      bulkSentTimestamp = this.formatToCST(new Date());
      cy.log(`⏰ Bulk Send Timestamp (CST): ${bulkSentTimestamp}`);
      this.elements.send_request_popup_send().should('be.visible').click({ force: true });
      cy.wait(5000);

      // STEP 5: Assert after bulk send request
      cy.wrap(indexesToCheck).each((rowIndex) => {
        cy.get('table tbody tr').eq(rowIndex).within(() => {
          cy.get('td').eq(communicationColIndex).invoke('text').then(updatedCommText => {
            expect(parseInt(updatedCommText.trim(), 10) || 0)
              .to.equal(initialData[rowIndex].count + 1);
          });
        });
      }).then(() => {
        this.verifyBulkRowsLogs(indexesToCheck, initialData, sentByText, bulkSentTimestamp);

        // STEP 6: INDIVIDUAL Send Request
        this.processIndividualSendRequests(
          communicationColIndex, statusColIndex, resourceNameColIndex, emailColIndex, sentByText, processedRows
        );

        // STEP 7: BULK Share Availability Link
        pauseStep(3000);
        this.elements.Action_button().should('be.visible').click({ force: true });
        pauseStep(1000);
        cy.contains('button.list-action-item', 'Share Availability Link').should('be.visible').click({ force: true });
        pauseStep(2000);
        cy.get('textarea').should('be.visible').type('Here is my availability.');
        pauseStep(1000);
        cy.contains('span', 'Send').should('be.visible').click({ force: true });
        const bulkShareTimestamp = this.formatToCST(new Date());
        cy.wait(5000);

        // STEP 8: Assert after bulk share link
        cy.wrap(indexesToCheck).each((rowIndex) => {
          cy.get('table tbody tr').eq(rowIndex).within(() => {
            cy.get('td').eq(communicationColIndex).invoke('text').then(updatedCommText => {
              expect(parseInt(updatedCommText.trim(), 10) || 0)
                .to.be.greaterThan(initialData[rowIndex].count + 1); // Should increment again
            });
          });
        }).then(() => {
          // Verify logs for bulk share link
          indexesToCheck.forEach(rowIndex => {
            const rowData = initialData[rowIndex];
            this.openLogPopupForRow(rowIndex);
            this.verifyLogEntry({
              resourceName: rowData.resourceName,
              messageType: 'Share Availability',
              recipientEmail: rowData.email,
              sentBy: sentByText,
              expectedTimestamp: bulkShareTimestamp,
              rowIndex: rowIndex,
              operationType: 'Bulk Share Availability Link'
            });
            this.closeLogPopup();
          });

          // STEP 9: INDIVIDUAL Share Availability Link
          this.processIndividualRowsSequentiallyForShare(
            communicationColIndex, statusColIndex, resourceNameColIndex, emailColIndex, sentByText
          );
        });

      });
    });
  });
}
  // NEW: Process individual Share Availability Link rows
  processIndividualRowsSequentiallyForShare(
  communicationColIndex, statusColIndex, resourceNameColIndex, emailColIndex, sentBy
) {
  const maxRowsToProcess = 3;
  cy.get('table tbody tr').then($allRows => {
    const eligibleRows = [];
    for (let i = 0; i < $allRows.length && eligibleRows.length < maxRowsToProcess; i++) {
      eligibleRows.push({
        index: i,
        resourceName: $allRows.eq(i).find('td').eq(resourceNameColIndex).text().trim(),
        email: $allRows.eq(i).find('td').eq(emailColIndex).text().trim()
      });
    }

    if (eligibleRows.length > 0) {
      const processRow = (currentIndex) => {
        if (currentIndex >= eligibleRows.length) return;
        const rowData = eligibleRows[currentIndex];
        const sendTime = new Date();
        const shareTimestamp = this.formatToCST(sendTime);

        this.closeAnyOpenPopups();
        cy.get('table tbody tr').eq(rowData.index).find('td:last-child span[aria-haspopup="menu"]').click({ force: true });
        cy.contains('button.list-action-item', 'Share Availability Link').click({ force: true });
        cy.get('textarea').should('be.visible').type('Here is my availability.');
        cy.contains('span', 'Send').click({ force: true });
        cy.wait(3000);

        this.openLogPopupForRow(rowData.index);
        this.verifyLogEntry({
          resourceName: rowData.resourceName,
          messageType: 'Share Availability',
          recipientEmail: rowData.email,
          sentBy: sentBy,
          expectedTimestamp: shareTimestamp,
          rowIndex: rowData.index,
          operationType: 'Individual Share Availability Link'
        });
        this.closeLogPopup();

        processRow(currentIndex + 1);
      };
      processRow(0);
    }
  });
  }
  // Method to verify logs for all bulk processed rows
  verifyBulkRowsLogs(rowIndices, initialData, sentBy, expectedTimestamp) {
    cy.log('🔍 Starting bulk rows log verification');

    cy.wrap(rowIndices).each((rowIndex) => {
      const rowData = initialData[rowIndex];

      this.openLogPopupForRow(rowIndex);

      this.verifyLogEntry({
        resourceName: rowData.resourceName,
        messageType: 'Send Request',
        recipientEmail: rowData.email,
        sentBy: sentBy,
        expectedTimestamp: expectedTimestamp,
        rowIndex: rowIndex,
        operationType: 'Bulk'
      });

      this.closeLogPopup();
    });
  }

  // Method to process individual send requests
  processIndividualSendRequests(communicationColIndex, statusColIndex, resourceNameColIndex, emailColIndex, sentBy, processedRows) {
    const maxRowsToProcess = 3;

    cy.log('🚀 Starting Individual Send Request Processing');

    cy.get('table tbody tr').then($allRows => {
      const eligibleRows = [];

      for (let i = 0; i < $allRows.length && eligibleRows.length < maxRowsToProcess; i++) {
        const $row = Cypress.$($allRows[i]);
        const commText = $row.find('td').eq(communicationColIndex).text().trim();
        const currentCount = parseInt(commText, 10) || 0;

        if (currentCount === 1) {
          const resourceName = $row.find('td').eq(resourceNameColIndex).text().trim();
          const email = $row.find('td').eq(emailColIndex).text().trim();

          eligibleRows.push({
            index: i,
            resourceName: resourceName,
            email: email,
            initialCount: currentCount
          });
        }
      }

      cy.log(`Found ${eligibleRows.length} eligible rows for individual processing`);

      if (eligibleRows.length > 0) {
        this.processIndividualRowsSequentially(eligibleRows, communicationColIndex, statusColIndex, sentBy, 0);
      } else {
        cy.log('⚠️ No eligible rows found for individual processing');
        this.performFinalStatusCheck(statusColIndex);
      }
    });
  }

  // Process individual rows sequentially
  processIndividualRowsSequentially(
    eligibleRows,
    communicationColIndex,
    statusColIndex,
    sentBy,
    currentIndex
  ) {
    if (currentIndex >= eligibleRows.length) {
      cy.log(`✅ Completed processing ${eligibleRows.length} individual rows`);
      this.performFinalStatusCheck(statusColIndex);
      return;
    }

    const rowData = eligibleRows[currentIndex];
    const rowIndex = rowData.index;

    cy.log(
      `Processing individual row ${rowIndex} (${currentIndex + 1}/${eligibleRows.length})`
    );

    this.closeAnyOpenPopups();

    cy.get('table tbody tr')
      .eq(rowIndex)
      .find('td')
      .eq(statusColIndex)
      .invoke('text')
      .then((initialStatus) => {
        const trimmedStatus = initialStatus.trim();

        cy.get('table tbody tr')
          .eq(rowIndex)
          .find('td:last-child span[aria-haspopup="menu"]')
          .should('be.visible')
          .click({ force: true });

        cy.wait(2000);

        cy.contains('button.list-action-item', 'Send Request')
          .should('be.visible')
          .click({ force: true });

        cy.wait(3000);

        const sendTime = new Date();
        const individualSentTimestamp = this.formatToCST(sendTime);
        cy.log(`⏰ Individual Send Timestamp (CST): ${individualSentTimestamp}`);

        cy.contains('span', 'Send')
          .should('be.visible')
          .click({ force: true });

        cy.wait(3000);

        cy.get('td')
          .eq(communicationColIndex)
          .invoke('text')
          .then((updatedCommText) => {
            const updatedCount = parseInt(updatedCommText.trim(), 10) || 0;
            expect(updatedCount).to.equal(
              rowData.initialCount + 1,
              `Individual Row ${rowIndex}: Count should increment`
            );
          });

        cy.get('td')
          .eq(statusColIndex)
          .invoke('text')
          .then((updatedStatusText) => {
            const newStatus = updatedStatusText.trim();
            if (trimmedStatus === 'Not Sent') {
              expect(newStatus).to.equal(
                'Pending',
                `Individual Row ${rowIndex}: Status should change to 'Pending'`
              );
            } else {
              expect(newStatus).to.not.equal(
                'Not Sent',
                `Individual Row ${rowIndex}: Status should not be 'Not Sent'`
              );
            }
          });

        this.openLogPopupForRow(rowIndex);

        this.verifyLogEntry({
          resourceName: rowData.resourceName,
          messageType: 'Send Request',
          recipientEmail: rowData.email,
          sentBy: sentBy,
          expectedTimestamp: individualSentTimestamp,
          rowIndex: rowIndex,
          operationType: 'Individual',
        });

        this.closeLogPopup();

        // Process next row
        this.processIndividualRowsSequentially(
          eligibleRows,
          communicationColIndex,
          statusColIndex,
          sentBy,
          currentIndex + 1
        );
      });
  }
  // Method to open log popup for a specific row
  openLogPopupForRow(rowIndex) {
    cy.log(`🔍 Opening logs for row ${rowIndex}`);

    this.closeAnyOpenPopups();

    cy.get('table tbody tr').should('be.visible').eq(rowIndex).within(() => {
      cy.get('td:last-child span[aria-haspopup="menu"]')
        .should('be.visible')
        .click({ force: true });
    });

    cy.wait(2000);

    cy.contains('button.list-action-item', 'View Logs')
      .should('be.visible')
      .click({ force: true });

    cy.wait(3000);
    cy.contains('Communication History').should('be.visible');
    cy.get('[role="dialog"]').should('be.visible');
  }

  /// Method to verify log entry with enhanced timestamp verification
  verifyLogEntry(logData) {
    const {
      resourceName,
      messageType,
      recipientEmail,
      sentBy,
      expectedTimestamp,
      rowIndex,
      operationType
    } = logData;

    cy.log(`🧾 Verifying ${operationType} log for ${resourceName}`);

    const cleanedResourceName = resourceName.replace(/\(\d+\)\d*/, '').trim();

    // Assert Resource Name in dialog header
    this.elements
      .logDialog()
      .find('div')
      .contains('Resource Name:')
      .parent()
      .should('contain.text', cleanedResourceName);
    cy.log(`✅ Resource Name verified: ${cleanedResourceName}`);

    this.elements.logDialog().within(() => {
      // ✅ Message Type verification
      cy.get('tbody tr').first().find('td').eq(0)
        .invoke('text')
        .then((text) => {
          const actualMessageType = text.trim();
          expect(actualMessageType).to.contain(messageType.trim(),
            `Expected message type to contain: ${messageType.trim()}`);
          cy.log(`✅ Message Type verified: ${actualMessageType}`);
        });

      // ✅ Recipient Email verification
      cy.get('tbody tr').first().find('td').eq(1)
        .invoke('text')
        .then((text) => {
          const actualEmail = text.trim();
          expect(actualEmail).to.contain(recipientEmail.trim(),
            `Expected recipient email to contain: ${recipientEmail.trim()}`);
          cy.log(`✅ Recipient Email verified: ${actualEmail}`);
        });

      // ✅ Sent By verification
      cy.get('tbody tr').first().find('td').eq(2)
        .invoke('text')
        .then((text) => {
          const actualSentBy = text.trim();
          expect(actualSentBy).to.contain(sentBy.trim(),
            `Expected 'Sent By' to contain: ${sentBy.trim()}`);
          cy.log(`✅ Sent By verified: ${actualSentBy}`);
        });

      // ✅ Enhanced Timestamp Verification with proper CST handling
      cy.get('tbody tr')
        .first()
        .find('td')
        .eq(3)
        .invoke('text')
        .then(actualTimestamp => {
          const cleanTimestamp = actualTimestamp.trim();

          cy.log(`📅 Expected Timestamp: ${expectedTimestamp}`);
          cy.log(`📅 Actual Timestamp: ${cleanTimestamp}`);

          // ✅ Format check: MM/DD/YYYY hh:mm AM/PM
          expect(cleanTimestamp).to.match(
            /^\d{2}\/\d{2}\/\d{4} \d{1,2}:\d{2} (AM|PM)( CST)?$/,
            '⏰ Timestamp should match format: MM/DD/YYYY hh:mm AM/PM [CST]'
          );

          // ✅ Parse timestamps considering CST timezone
          const actualDate = this.parseTimestampAsCST(cleanTimestamp);
          const expectedDate = this.parseTimestampAsCST(expectedTimestamp);

          // Validate parsed dates
          if (isNaN(actualDate.getTime()) || isNaN(expectedDate.getTime())) {
            throw new Error(`Invalid date parsing - Actual: ${actualDate}, Expected: ${expectedDate}`);
          }

          const diffInMs = Math.abs(actualDate - expectedDate);
          const diffInMinutes = diffInMs / (1000 * 60);

          cy.log(`🕐 Actual Date (CST): ${actualDate.toISOString()}`);
          cy.log(`🕐 Expected Date (CST): ${expectedDate.toISOString()}`);

          expect(diffInMinutes).to.be.lessThan(
            10,
            `⏱ Timestamp difference too large: ${diffInMinutes.toFixed(2)} min`
          );

          cy.log(`✅ Timestamp verified (Δ ${diffInMinutes.toFixed(2)} min)`);
        });
    });

    cy.log(`🎉 ${operationType} log verification completed for ${resourceName} (Row ${rowIndex})`);
  }

  // Helper method to close log popup
  closeLogPopup() {
    cy.get('body').then($body => {
      if ($body.find('[role="dialog"]').length > 0) {
        cy.log('🔄 Closing log popup');

        cy.get('[role="dialog"]').then($dialog => {
          if ($dialog.find('button[aria-label="Close"]').length > 0) {
            cy.get('[role="dialog"] button[aria-label="Close"]').click({ force: true });
          } else if ($dialog.find('button:contains("×")').length > 0) {
            cy.get('[role="dialog"] button:contains("×")').click({ force: true });
          } else if ($dialog.find('button:contains("Close")').length > 0) {
            cy.get('[role="dialog"] button:contains("Close")').click({ force: true });
          } else {
            cy.get('[role="dialog"]').type('{esc}', { force: true });
          }
        });

        cy.get('[role="dialog"]').should('not.exist');
        cy.wait(1000);
      }
    });
  }

  // Helper method to close any open popups
  closeAnyOpenPopups() {
    cy.get('body').then($body => {
      if ($body.find('[role="dialog"]').length > 0) {
        cy.log('🔄 Closing open popup');

        cy.get('[role="dialog"]').then($dialog => {
          if ($dialog.find('button[aria-label="Close"]').length > 0) {
            cy.get('[role="dialog"] button[aria-label="Close"]').click({ force: true });
          } else if ($dialog.find('button:contains("×")').length > 0) {
            cy.get('[role="dialog"] button:contains("×")').click({ force: true });
          } else if ($dialog.find('button:contains("Close")').length > 0) {
            cy.get('[role="dialog"] button:contains("Close")').click({ force: true });
          } else {
            cy.get('[role="dialog"]').type('{esc}', { force: true });
          }
        });

        cy.get('[role="dialog"]').should('not.exist');
        cy.wait(1000);
      }
    });
  }

  // Helper method for final status check
  performFinalStatusCheck(statusColIndex) {
    cy.log('🔁 Performing Final Status Check for Top 8 Rows');

    this.closeAnyOpenPopups();

    for (let i = 0; i < 8; i++) {
      cy.get('table tbody tr').should('be.visible').eq(i).find('td').eq(statusColIndex).invoke('text').then(statusText => {
        const finalStatus = statusText.trim();
        cy.log(`Final Check - Row ${i + 1}: Status = ${finalStatus}`);
      });
    }
  }

  // ✅ Resource form validation method
  resource_formfill_Validations() {
    this.add_resource_button();
    this.Resource_Titles_check();
    this.fillResourceForm();
    this.Resource_Assert_after_add();
    this.Inline_edit_fields();
  }

  // Placeholder methods for resource validation (implement as needed)
  add_resource_button() {
    cy.log('Adding resource button functionality');
  }

  Resource_Titles_check() {
    cy.log('Checking resource titles');
  }

  fillResourceForm() {
    cy.log('Filling resource form');
  }

  Resource_Assert_after_add() {
    cy.log('Asserting resource after add');
  }

}