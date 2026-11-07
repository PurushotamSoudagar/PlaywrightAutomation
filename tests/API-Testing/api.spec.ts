import { test, expect } from "@playwright/test";

test.describe("API Testing", () => {

 test("GET /products" ,  async ({ request }) => {

    const apiurl = "https://api.practicesoftwaretesting.com";
    const response = await request.get(apiurl+"/products");

    expect(response.status()).toBe(200);
    const responsebody = await response.json();
   expect(responsebody.data.length).toBe(9);
   expect(responsebody.total).toBe(50);

 });

test("POST /users/login" ,  async ({ request }) => {

    const apiurl = "https://api.practicesoftwaretesting.com";
    const response = await request.post(apiurl + "/users/login",{
      data:{
         email:"customer@practicesoftwaretesting.com",
         password:"welcome01",
      },
    });

    expect(response.status()).toBe(200);
    const responsebody = await response.json();
   expect(responsebody.access_token).not.toBeNull();
   expect(responsebody.access_token).toBeTruthy();

 });
});