import { expect, Locator } from "@playwright/test";

/**
 * Check if the given element is (not) enabled
 * @param  {String}   locatorName   Element locator name in page object
 * @param  {String}   pageName    Page object key name in page fixtures
 * @param  {String}   falseCase Check for an enabled or a disabled element
 */
export default async (
  { pages }: { pages: PageFixtures },
  locatorName: string,
  pageName: string,
  falseCase: string,
) => {
  const pageObject = await pages[pageName];
  const locator: Locator = pageObject[locatorName];
  if (falseCase === " not") {
    await expect(locator).not.toBeAttached();
  } else {
    await expect(locator).toBeAttached();
  }
};
