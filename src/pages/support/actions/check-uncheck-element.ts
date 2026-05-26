import { Locator } from "playwright";

/**
 * Perform an click action on the given element
 * @param  {String}   action  The action to perform (click or doubleClick)
 * @param  {String}   type    Type of the element (link or selector)
 * @param  {String}   selector Element selector
 */
export default async (
  { pages }: { pages: PageFixtures },
  action: "check" | "uncheck",
  locatorName: string,
  pageName: string,
) => {
  const method = action === "check" ? "click" : "uncheck";
  const pageObject = await pages[pageName];
  const locator: Locator = pageObject[locatorName];
  await locator[method]();
};
