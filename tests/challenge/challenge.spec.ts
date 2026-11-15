import { test , expect } from "@playwright/test";

test.describe("Checkout Challenge ", async () => {

test.use({ storageState: ".auth/customer01.json" });

test.beforeEach(async ({ page }) => {
  await page.goto("https://practicesoftwaretesting.com/");
});

test("buy now pay later" , async ({ page }) => {

    await page.getByText("Claw Hammer with Shock Reduction Grip").click();
    await expect(page).toHaveURL(/product/); 
    await page.getByTestId("add-to-cart").click();
    await expect(page.getByTestId("cart-quantity")).toHaveText("1");
    await page.getByTestId("nav-cart").click();
    await expect(page.getByTestId("product-title")).toHaveText("Claw Hammer with Shock Reduction Grip");
    await page.getByTestId("proceed-1").click();
    await page.getByTestId("proceed-2").click();
    await page.setDefaultTimeout(10000);
     const option = page.getByTestId("country");
    await option.selectOption("IN");
    await page.getByTestId("postal_code").fill("560001");
    await page.getByTestId("house_number").fill("123");

    // Wait for address autofill; enter State if it remains empty.
    await expect(page.getByTestId("state")).not.toHaveValue("");
    await page.getByTestId("proceed-3").click();

    const paymentMethod = page.getByTestId("payment-method");
    await expect(paymentMethod).toBeVisible();
    await paymentMethod.selectOption("buy-now-pay-later");
    const installements = page.getByTestId("monthly_installments");
    await installements.selectOption("6");
    await page.getByTestId("finish").click();

    await expect(page.getByTestId("payment-success-message")).toContainText("Payment was successful");

});

});


test.describe("API Challenge ", () => {
test("GETproducts/{id}", async ({ request }) => {
    const apiUrl= "https://api.practicesoftwaretesting.com";
    const apiresponse = await request.get(`${apiUrl}/products/search?q=thor%20hammer`);
    expect(apiresponse.status()).toBe(200);

    const productbody= await apiresponse.json();
    
    const productId= productbody.data[0].id;
  const productUrl = `${apiUrl}/products/${productId}`;
  const productResponse = await request.get(productUrl);
  expect(productResponse.status()).toBe(200);
  expect(productbody.data.length).toBeGreaterThan(0);
  const productdata= productbody.data[0];
  expect(productdata.in_stock).toBe(true);
  expect(productdata.name).toBe("Thor Hammer");
  expect(productdata.price).toBe(11.14);
});

});