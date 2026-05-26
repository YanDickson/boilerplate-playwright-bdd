import { Locator } from "playwright";

/**
 * Waits for the element on the specified page.
 * @param  {String}   locatorName Element locator name in page object
 * @param  {String}   pageName    Page object key name in page fixtures
 * @param  {Number}   timeoutMs   Number of milliseconds to wait
 */
export default async (
  { pages }: { pages: PageFixtures },
  locatorName: string,
  pageName: string,
  timeoutMs: number

) => {
  const pageObject = await pages[pageName];
  const locator: Locator = pageObject[locatorName];
  if(timeoutMs === null) {
    await locator.waitFor();
  } else {
    await locator.waitFor({timeout: timeoutMs});
  }
};
