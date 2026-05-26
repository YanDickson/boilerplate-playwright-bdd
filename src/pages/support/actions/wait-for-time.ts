import { Page } from "playwright";

/**
 * Implicitly waits for the given amount of milliseconds.
 * @param  {Number}   milliseconds Number of milliseconds to pause execution for
 * ** NOTE: Method is discouraged by Playwright. Use Locator actions and web assertions that wait automatically.
 */
export default async (
  { pages }: { pages: PageFixtures },
  milliseconds: number
) => {
  const pageObject = await pages["BasePage"];
  const page: Page = pageObject.page
  await page.waitForTimeout(milliseconds);
};
