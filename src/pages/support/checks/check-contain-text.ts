import { expect, Locator } from "@playwright/test";

/**
 * Check if the given element does (not) contain the given text
 * @param  {String}   locatorName   Element locator name in page object
 * @param  {String}   pageName    Page object key name in page fixtures
 * @param  {String}   falseCase Check for a text or the absence of it in the element
 * @param  {String}   expectedText Text to check for in the element
 */
export default async (
  { pages }: { pages: PageFixtures },
  locatorName: string,
  pageName: string,
  falseCase: " not",
  expectedText: string,
) => {
  const pageObject = await pages[pageName];
  const locator: Locator = pageObject[locatorName];

  let boolFalseCase: boolean;
  let stringExpectedText = expectedText;

  if (typeof expectedText === "undefined") {
    stringExpectedText = falseCase;
    boolFalseCase = false;
  } else {
    boolFalseCase = falseCase === " not";
  }

  if (boolFalseCase) {
    await expect(locator).not.toContainText(expectedText);
  } else {
    await expect(locator).toContainText(expectedText);
  }
};
