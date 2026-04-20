const { test, expect } = require('@playwright/test')
test('Mouse Right Click', async ({ page }) => {

    await page.goto("https://demoqa.com/buttons")
    const rightbutton = await page.locator("//button[@id='rightClickBtn']")

    //right click action
    await rightbutton.click({ button: "right" });
    await page.waitForTimeout(7000)



})