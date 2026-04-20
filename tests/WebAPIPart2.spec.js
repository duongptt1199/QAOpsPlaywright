const { test, expect } = require('@playwright/test')
let webContext;

test.beforeAll(async ({ browser }) => {
    const context = await browser.newContext();
    const page = await context.newPage()
    await page.goto("https://rahulshettyacademy.com/client");
    await page.locator("#userEmail").fill("anshika@gmail.com");
    await page.locator("#userPassword").fill("Iamking@000");
    await page.locator("[value='Login']").click();
    await page.waitForLoadState('networkidle');
    await context.storageState({ path: 'state.json' });// tạo ra file package json
    webContext = await browser.newContext({ storageState: 'state.json' });
})
test('Client Login', async () => {
    //login and reach orders page

    const email = "anshika@gmail.com";
    const productName = 'zara coat 3';
    const page = await webContext.createPage();
    await page.goto("https://rahulshettyacademy.com/client");
    const products = page.locator(".card-body");



    const titles = await page.locator(".card-body b").allTextContents();
    const count = await products.count();
    for (let i = 0; i < count; ++i) {
        if (await products.nth(i).locator("b").textContent() === productName) {
            //add to cart
            await products.nth(i).locator("text= Add To Cart").click();
            break;
        }
    }

    await page.locator("[routerlink*='cart']").click();
    //await page.pause();


})