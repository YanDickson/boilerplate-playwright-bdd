import { expect, Locator } from "@playwright/test";

/**
 * Check if the given element does (not) have the given text
 * @param  {String}   locatorName   Element locator name in page object
 * @param  {String}   pageName    Page object key name in page fixtures
 * @param  {String}   falseCase Check for a text or the absence of it in the element
 * @param  {String}   expectedValue Value to check for in the element
 */
export default async (
  { pages }: { pages: PageFixtures },
  locatorName: string,
  pageName: string,
  falseCase: " not",
  expectedValue: string,
) => {
  const pageObject = await pages[pageName];
  const locator: Locator = pageObject[locatorName];

  let boolFalseCase: boolean;
  let stringExpectedValue = expectedValue;

  if (typeof expectedValue === "undefined") {
    stringExpectedValue = falseCase;
    boolFalseCase = false;
  } else {
    boolFalseCase = falseCase === " not";
  }

  if (boolFalseCase) {
    await expect(locator).not.toHaveValue(expectedValue);
  } else {
    await expect(locator).toHaveValue(expectedValue);
  }
};
