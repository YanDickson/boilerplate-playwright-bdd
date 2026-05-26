import { Page } from "playwright";

/**
 * Reloads the current page.
 */
export default async (
  { pages }: { pages: PageFixtures },
) => {
  const pageObject = await pages["BasePage"];
  const page: Page = pageObject.page
  await page.reload();
};
