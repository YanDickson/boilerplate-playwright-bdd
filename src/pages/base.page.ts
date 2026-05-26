import { Locator, Page } from "@playwright/test";
import dotenv from 'dotenv';
dotenv.config();

export class BasePage {
  public baseURL = process.env.BASE_URL;

  constructor(protected page: Page) {
    this.page = page;
  }

  get pageHeader(): Locator {
    return this.page.locator("h1");
  }

  async navigateTo(path: string = ""): Promise<void> {
    await this.page.goto(path);
  }
}
