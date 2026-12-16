import {
  BeforeAll,
  AfterAll,
  Before,
  After,
  Status,
  setDefaultTimeout,
} from "@cucumber/cucumber";
import { chromium, selectors, Browser } from "@playwright/test";
import { CustomWorld } from "./world";

const BASE_URL = process.env.BASE_URL ?? "https://www.saucedemo.com";
let browser: Browser;

setDefaultTimeout(30_000);

BeforeAll(async function () {
  selectors.setTestIdAttribute("data-test");
  browser = await chromium.launch({
    headless: process.env.HEADED !== "true",
    slowMo: Number(process.env.SLOWMO ?? 0),
  });
});

Before(async function (this: CustomWorld) {
  this.context = await browser.newContext({ baseURL: BASE_URL });
  this.page = await this.context.newPage();
});

After(async function (this: CustomWorld, { result }) {
  if (result?.status === Status.FAILED) {
    const screenshot = await this.page.screenshot({ fullPage: true });
    this.attach(screenshot, "image/png");
  }
  await this.context.close();
});

AfterAll(async function () {
  await browser.close();
});
