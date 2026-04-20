const { test, expect } = require('@playwright/test')
test('Drag & Drop', async ({ page }) => {
    await page.goto("https://testautomationpractice.blogspot.com/")

    const drag1 = await page.locator("//p[normalize-space()='Drag me to my target']")
    const drop1 = await page.locator("//div[@id='droppable']")

    //approach 1
    // await drag1.hover()
    // await page.mouse.down()

    // await drop1.hover()
    // await page.mouse.up()

    // await page.waitForTimeout(5000)

    //Approach 2

    await drag1.dragTo(drop1)

})