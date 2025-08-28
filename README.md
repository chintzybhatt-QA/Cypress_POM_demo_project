# 🚀 Cypress E2E Automation Framework

📋 Demo/Reference Project: This is a sample Cypress automation framework showcasing best practices and design patterns. It serves as a template and reference guide for building scalable test automation frameworks using Page Object Model (POM), Data Factory pattern, and modular architecture.

⚠️ Important Notice
This is a demonstration project for educational and reference purposes.

🔧 Not Ready to Run: Requires significant configuration and customization for your specific application
🎯 Template Purpose: Use this as a starting point and reference for your own automation framework
📚 Learning Resource: Demonstrates industry best practices and modern automation patterns
🛠️ Customization Required: You'll need to adapt selectors, URLs, test data, and logic for your application


📚 How to Use This Reference
As a Learning Resource

Study the Structure: Examine how POM, constants, and data factories are organized
Understand Patterns: Learn modern automation design patterns and best practices
Code Examples: Review implementation examples for common testing scenarios

As a Project Template

Copy Structure: Use the folder organization as a blueprint for your project
Adapt Components: Modify page objects, constants, and test data for your application
Extend Framework: Add new modules and features based on your testing needs

## 📋 Table of Contents

- [✨ Key Features](#-key-features)
- [📂 Project Structure](#-project-structure)
- [🔧 Framework Components](#-framework-components)
- [⚡ Quick Start](#-quick-start)
- [🎯 Usage Examples](#-usage-examples)
- [📊 Reporting](#-reporting)
- [🧪 Test Execution](#-test-execution)
- [📄 License](#-license)

## ✨ Key Features

| Feature | Description |
|---------|-------------|
| 🎭 **Page Object Model (POM)** | Clean separation of UI locators and actions from test logic |
| 📊 **Constants Management** | Centralized storage for error messages, validations, and selectors |
| 🏭 **Data Factory Pattern** | Dynamic test data generation using faker.js |
| 📁 **Fixtures Support** | Static JSON files for test data and file uploads |
| 🔧 **Custom Commands** | Reusable Cypress commands for common operations |
| 📈 **Mochawesome Reporting** | Beautiful HTML reports with screenshots |
| 🗂️ **Feature-Based Organization** | Modular test structure grouped by application modules |



## 📂 Project Structure

```
cypress/
├── 📁 e2e/                          # 🧪 Test Cases
│   ├── Demo_flow.cy.js              # End-to-end demo workflow
│   ├── Demoflow_event.cy.js         # Event flow validation
│   ├── 🔐 auth/                     # Authentication Module
│   │   ├── login.cy.js
│   │   ├── forgot_password.cy.js
│   │   └── change_password.cy.js
│   ├── 🏢 tenant/                   # Tenant Management Module
│   │   ├── tenant_create.cy.js
│   ├── 📋 constant/                 # Static Values & Validations
│   │   ├── demoflow.js
│   │   ├── Event.js
│   │   ├── tenant.js
│   │   └── auth/
│   │       └── signin.js
│   └── 📄 pageobjects/              # Page Object Model Classes
│       ├── signin.js
│       ├── tenant.js
│       ├── demoflow.js
│       ├── demoflow_events.js
│       ├── forgot_password.js
│       └── change_password.js
├── 📊 fixtures/                     # Static Test Data
│   ├── auth/
│   │   └── signin.json
│   └── tenant/
│       ├── addUpdate.json
│       ├── list.json
│       └── upload_files/
│           └── sample-logo.png
├── 🛠️ support/
│   ├── commands.ts                  # Custom Commands
│   └── datafactory/                 # Dynamic Data Generation
│       ├── resource_fakedata.js
│       └── tenant_fakedata.js
├── 📈 reports/                      # Test Reports (Git ignored)
└── 📷 screenshots/                  # Failure Screenshots (Git ignored)
```

## 🔧 Framework Components

### 🎭 Page Object Model (POM)

Encapsulates page elements and actions for better maintainability and reusability.

```javascript
class SignInPage {
  elements = {
    username: () => cy.get('#username'),
    password: () => cy.get('#password'),
    loginBtn: () => cy.get('button[type=submit]'),
    errorMessage: () => cy.get('.error-message')
  };

  login(username, password) {
    this.elements.username().type(username);
    this.elements.password().type(password);
    this.elements.loginBtn().click();
  }

  verifyErrorMessage(expectedMessage) {
    this.elements.errorMessage().should('contain.text', expectedMessage);
  }
}

module.exports = new SignInPage();
```

### 📋 Constants

Centralized configuration for error messages, validations, and selectors.

```javascript
// cypress/e2e/constant/auth/signin.js
module.exports = {
  ERRORS: {
    EMPTY_USERNAME: "Username is required",
    EMPTY_PASSWORD: "Password is required",
    INVALID_CREDENTIALS: "Invalid username or password"
  },
  SELECTORS: {
    LOGIN_FORM: '[data-testid="login-form"]',
    USERNAME_FIELD: '[data-testid="username"]'
  }
};
```

### 🏭 Data Factory

Dynamic test data generation using faker.js for realistic test scenarios.

```javascript
// cypress/support/datafactory/tenant_fakedata.js
const { faker } = require('@faker-js/faker');

module.exports = {
  createTenant: () => ({
    name: faker.company.name(),
    email: faker.internet.email(),
    phone: faker.phone.number(),
    address: {
      street: faker.location.streetAddress(),
      city: faker.location.city(),
      zipCode: faker.location.zipCode()
    },
    website: faker.internet.url()
  }),

  createUser: () => ({
    firstName: faker.person.firstName(),
    lastName: faker.person.lastName(),
    email: faker.internet.email(),
    role: faker.helpers.arrayElement(['admin', 'user', 'viewer'])
  })
};
```

### 📊 Fixtures

Static test data stored in JSON format for consistent test scenarios.

```json
// cypress/fixtures/auth/signin.json
{
  "validUser": {
    "username": "admin@example.com",
    "password": "SecurePass123!"
  },
  "invalidUser": {
    "username": "invalid@example.com",
    "password": "wrongpassword"
  },
  "testScenarios": {
    "emptyCredentials": {
      "username": "",
      "password": ""
    }
  }
}
```

## ⚡ Quick Start

### Prerequisites

- **Node.js** >= 16.0.0
- **npm** or **yarn**

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/your-username/cypress-automation-framework.git
   cd cypress-automation-framework
   ```

2. **Install dependencies**
   ```bash
   npm install
   # or
   yarn install
   ```

3. **Set up environment variables**
   ```bash
   cp cypress.env.json.example cypress.env.json
   # Edit cypress.env.json with your configuration
   ```


### Example Test Usage

```javascript
// cypress/e2e/tenant/tenant_create.cy.js
import TenantPage from '../pageobjects/tenant.js';
import TenantData from '../support/datafactory/tenant_fakedata.js';
import TenantConstants from '../constant/tenant.js';

describe('Tenant Creation', () => {
  beforeEach(() => {
    cy.login(); // Custom command for authentication
  });

  it('should create a new tenant with valid data', () => {
    const tenantData = TenantData.createTenant();
    
    TenantPage.navigateToCreateTenant();
    TenantPage.fillTenantForm(tenantData);
    TenantPage.submitForm();
    
    cy.url().should('include', '/tenants');
    TenantPage.verifySuccessMessage(TenantConstants.MESSAGES.CREATE_SUCCESS);
  });
});
```

## 📊 Reporting

### Mochawesome Reports

Generate beautiful HTML reports with screenshots and detailed test results.

```bash
# Generate reports
npx cypress run --reporter mochawesome

# View reports
open reports/mochawesome.html
```

### Report Features

- ✅ **Test Results Summary**
- 📊 **Pass/Fail Statistics**
- 📷 **Screenshots on Failures**
- ⏱️ **Execution Time**
- 🔍 **Detailed Error Messages**


### Best Practices Implemented

| Practice | Implementation |
|----------|---------------|
| 🔄 **DRY Principle** | Reusable page objects and custom commands |
| 🏗️ **Modular Design** | Feature-based test organization |
| 📝 **Clear Naming** | Descriptive test and file names |
| 🎯 **Single Responsibility** | Each component has a specific purpose |
| 🔒 **Security** | Environment variables for sensitive data |
| 📊 **Reporting** | Comprehensive test reports and screenshots |
| 🚀 **Performance** | Efficient selectors and optimized waits |


## 📄 License

This project is licensed under the **MIT License** 

---

**Built with ❤️ for the QA Community**
