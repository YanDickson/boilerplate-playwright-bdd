import { Locator, Page } from "@playwright/test";
import { BasePage } from "./base.page.js";

export class FormPage extends BasePage {
  constructor(public page: Page) {
    super(page);
  }

  get firstNameInput(): Locator {
    return this.page.locator("#firstname");
  }

  get middleNameInput(): Locator {
    return this.page.locator("#middlename");
  }

  get lastNameInput(): Locator {
    return this.page.locator("#lastname");
  }

  get emailInput(): Locator {
    return this.page.locator("#email");
  }

  get passwordInput(): Locator {
    return this.page.locator("#password");
  }

  get addressTextArea(): Locator {
    return this.page.locator("#address");
  }

  get cityInput(): Locator {
    return this.page.locator("#city");
  }

  get stateInput(): Locator {
    return this.page.locator("#states");
  }

  get pinCodeInput(): Locator {
    return this.page.locator("#pincode");
  }

  get submitButton(): Locator {
    return this.page.getByRole("button", { name: "Submit" });
  }

  // Form submitted successfully
  get formMessage(): Locator {
    return this.page.locator("#message");
  }
}
