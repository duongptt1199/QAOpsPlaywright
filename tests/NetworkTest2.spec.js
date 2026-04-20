const { test,expect } = require('@playwright/test');
 
 
test('@QW Security test request intercept', async ({ page }) => {
 
    //login and reach orders page
    await page.goto("https://rahulshettyacademy.com/client");
    await page.locator("#userEmail").fill("anshika@gmail.com");
    await page.locator("#userPassword").fill("Iamking@000");
    await page.locator("[value='Login']").click();
    await page.waitForLoadState('networkidle');
    await page.locator(".card-body b").first().waitFor();

//login and rech orrder page
await page.route("https://rahulshettyacademy.com/api/ecom/order/get-orders-details?id=*",
    route=>route.continue({url: "https://rahulshettyacademy.com/api/ecom/order/get-orders-details?id=69a0025b0ab5a029774bac33"}))
await page.locator("button:has-text('View')").click();
await expect(page.locator("p").last()).toHaveText("You are not authorize to view this order")

})