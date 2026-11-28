import { test , expect } from "@playwright/test";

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