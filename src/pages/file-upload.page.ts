import { BasePage } from "./base.page.js";
import { Locator, Page } from "playwright";

export class FileUploadPage extends BasePage {
  constructor(public page: Page) {
    super(page);
  }

  get fileInput(): Locator {
    return this.page.locator("#fileInput");
  }

  get fileInfo(): Locator {
    return this.page.locator("#fileInfo");
  }
}
