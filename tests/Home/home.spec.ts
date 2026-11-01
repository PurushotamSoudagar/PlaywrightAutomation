import { test, expect } from "@playwright/test";

test.describe("Home Page test", () => {
  test.beforeEach(async ({ page }) => {
    await page.goto("https://practicesoftwaretesting.com/");
  });

  test("Check Sign in", async ({ page }) => {
    await page.goto("https://practicesoftwaretesting.com/");
    //Ensure Sign In button is visible
    await expect(page.getByTestId("nav-sign-in")).toHaveText("Sign in");
     console.log("✔ Success: Sign in test passed successfully :)");
  });

  //Check the Page Title
  test("Validate Page Title", async ({ page }) => {
    await expect(page).toHaveTitle(
      "Practice Software Testing - Toolshop - v5.0",
    );
    console.log("✔ Success: Page title test passed successfully :)");
  });

  //Check the count of the items
  test("Check the count of items", async ({ page }) => {
    const productGrid = page.locator(".col-md-9");
    await expect(productGrid.getByRole("link")).toHaveCount(9);
    console.log("✔ Success: Item count test passed successfully :)");
  });

  test("Check the count of items in the product grid", async ({ page }) => {
    const productGrid = page.locator(".col-md-9");
    await page.getByLabel("search").fill("Thor Hammer");
    await page.getByTestId("search-submit").click();
    await expect(productGrid.getByRole("link")).toHaveCount(1);
    await expect(page.getByAltText("Thor Hammer")).toBeVisible();
    console.log("✔ Success: Product grid item count test passed successfully :)");
  });
});

test.afterEach("close Browser", async ({ page }, testInfo) => {
  if (testInfo.status !== testInfo.expectedStatus) {
    // Test has failed, take a screenshot
    await page.screenshot({ path: `screenshots/${testInfo.title}.png` });
  }

  await page.close();
});
