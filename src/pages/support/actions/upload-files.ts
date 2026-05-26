import { Locator } from "playwright";
import * as path from "path";

const handleMultipleFiles = (fileNames: string) => {
  const fileNamesArray = fileNames
    .split(",")
    .map((fileName) => fileName.trim());
  return fileNamesArray.map((fileName) =>
    path.join(process.cwd(), "src/helper/files", fileName),
  );
};

/**
 * Fills an input field on a given page with the given value
 * @param  {String}   fileNames   Name of the files to upload, should be located in src/helper/files, multiple file names should be separated by comma
 * @param  {String}   locatorName Element locator name in page object
 * @param  {String}   pageName    Page object key name in page fixtures
 */
export default async (
  { pages }: { pages: PageFixtures },
  fileNames: string,
  locatorName: string,
  pageName: string,
) => {
  const fileList = handleMultipleFiles(fileNames);
  const pageObject = await pages[pageName];
  const locator: Locator = pageObject[locatorName];
  await locator.setInputFiles(fileList);
};
