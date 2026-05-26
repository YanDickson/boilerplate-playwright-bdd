import { Page, Locator } from "@playwright/test";
import { BasePage } from "./base.page.js";

export class CheckboxPage extends BasePage {
  constructor(public page: Page) {
    super(page);
  }

  get enabledCheckDemo1(): Locator {
    return this.page.locator("#chk1");
  }

  get enabledCheckDemo2(): Locator {
    return this.page.locator("#chk2");
  }

  get disabledCheckDemo1(): Locator {
    return this.page.locator("#chk3");
  }

  get disabledCheckDemo2(): Locator {
    return this.page.locator("#chk4");
  }
}
