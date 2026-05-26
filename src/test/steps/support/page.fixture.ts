/**
 * This was adapted from the Creating a fixture example in the Playwright docs:
 * https://playwright.dev/docs/test-fixtures#creating-a-fixture
 */

import { test as base, createBdd } from "playwright-bdd";
import { Page, Locator } from "@playwright/test";

// Define a type for page object constructors
type PageConstructor = new (page: Page) => any;

// Define the structure of the dynamically imported module
type PageModule = Record<string, PageConstructor>;

export interface BasePageObject {
  pageElements: Record<string, Locator>;
}

export const test = base.extend<{
  pages: PageFixtures;
}>({
  pages: async ({ page }, use) => {
    const pageInstances: PageFixtures = {};

    // Dynamically import all page objects from the index.ts file
    const Pages: PageModule = await import("../../../pages/support/index.js");

    // Iterate over the dynamically imported page objects
    for (const [key, PageClass] of Object.entries(Pages)) {
      if (typeof PageClass === "function") {
        pageInstances[key] = new PageClass(page); // Create an instance of the page object
      }
    }

    await use(pageInstances);
  },
});

export const { Given, When, Then, After } = createBdd(test);
