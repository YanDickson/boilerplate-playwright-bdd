import { Locator } from "playwright";

/**
 * Fills an input field on a given page with the given value
 * @param  {String}   value   The value to set the selector to
 * @param  {String}   locatorName Element locator name in page object
 * @param  {String}   pageName    Page object key name in page fixtures
 */
export default async (
  { pages }: { pages: PageFixtures },
  value: string,
  locatorName: string,
  pageName: string,
) => {
  const pageObject = await pages[pageName];
  const locator: Locator = pageObject[locatorName];
  await locator.fill(value);
};
