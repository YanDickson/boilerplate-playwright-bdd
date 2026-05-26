# Playwright-BDD Boilerplate Project

This is a boilerplate project for [Playwright-BDD](https://vitalets.github.io/playwright-bdd/#/) framework.

In this project, playwright's locator actions are used to create step definition that can be used for any locator in a specified page object.


## Page Objects
When replicating, each page should ideally have it's own page object file. In this file all page locators should be stored.

Page objects should be extended to include any custom methods that might be required for more specific actions and assertions.

### Support
Pages have a support directory, `src\pages\support`, where check and action functions are stored. These functions are linked to predefined step definitions.

#### The `index.ts` file:
Instead of importing individual page object files, the exports are stored in `src\pages\support\index.ts`. This allows for each page object file to be dynamically imported.


## Steps

### Predefined Steps
There are predefined steps that cover the assertions and locator actions that are typical in any test automation project. These can be found in `src\test\steps\pre-defined`. Steps provided here are not exhaustive and can be further extended.

These steps can be copied directly into any feature file and have the desired locator name and page name passed in as parameters of the step.

### Custom Steps

While there are predefined steps designed for general locator and page actions, if any custom steps are required, the `src\test\steps` directory can be further extended to include steps for specific page, for example.


### Page fixture

The file, `src\test\steps\support\page.fixture.ts`, defines a Playwright test fixture. It dynamically loads and initializes page objects for use in the step definitions. It is designed to simplify the management of the project's.


## Test Environment
This project is configured to be executed on https://testing.qaautomationlabs.com/, a website to practice test automation. However, configuration can be done for any website.

## References
Inspired by: [cucumber-boilerplate](https://github.com/webdriverio/cucumber-boilerplate/tree/805b91fa2fd124795376be28faef8971bd8e7434)