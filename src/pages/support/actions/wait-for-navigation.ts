import { Page } from "playwright";

/**
 * Wait for navigation to URL
 * @param  {String}   type Type of navigation (full URL or path to append to base URL)
 * @param  {String}   path The full URL or path to navigate to
 */
export default async (
  { pages }: { pages: PageFixtures },
  type: "url" | "path",
  path: string,
) => {
  const pageObject = await pages["BasePage"];
  const page: Page = pageObject.page;
  const url = type === "url" ? path : process.env.BASE_URL! + path;
  await page.waitForURL(url);
};
