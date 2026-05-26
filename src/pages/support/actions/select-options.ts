import { Locator } from "playwright";

const handleMultipleOptions = (selectOptions: string) => {
  const selectOptionsArray = selectOptions
    .split(",")
    .map((selectOption) => selectOption.trim());
  return selectOptionsArray;
};

/**
 * Fills an input field on a given page with the given value
 * @param {String}   multiple    Whether to select a single or multiple options, should be "option" or "options"
 * @param  {String}   selectOptions   Value(s) to select, multiple values should be separated by comma
 * @param  {String}   locatorName Element locator name in page object
 * @param  {String}   pageName    Page object key name in page fixtures
 */
export default async (
  { pages }: { pages: PageFixtures },
  multiple: "option" | "options",
  selectOptions: string,
  locatorName: string,
  pageName: string,
) => {
  const pageObject = await pages[pageName];
  const locator: Locator = pageObject[locatorName];
  let options: string | string[] = selectOptions;

  if (multiple === "options") {
    options = handleMultipleOptions(selectOptions);
  }

  await locator.selectOption(options);
};
