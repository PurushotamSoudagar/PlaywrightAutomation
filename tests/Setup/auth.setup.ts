import { test as setup, expect } from "@playwright/test";

setup("Create Customer 01 auth", async ({ page, context }) => {
const email ="customer@practicesoftwaretesting.com";
const password = "welcome01";
const customer01AuthFile = ".auth/customer01.json";

await page.goto("https://practicesoftwaretesting.com/auth/login");

//fill the email
await page.locator('[data-test="email"]').fill(email);
//fill the password
await page.locator('[data-test="password"]').fill(password);
//click on the login button
await page.getByTestId("login-submit").click();

 await expect(page.locator('[data-test="nav-menu"]')).toContainText(
    "Jane Doe");
await context.storageState({path: customer01AuthFile});

});
