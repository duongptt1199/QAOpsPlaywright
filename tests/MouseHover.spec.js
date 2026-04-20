const {test, expect} = require ('@playwright/test')
test ('Mouse Hover Action', async ({page})=> {
    await page.goto("https://demo.opencart.com/")

    await page.waitForLoadState("https://demo.opencart.com/")
    
    const Desktops = await page.locator("//a[normalize-space()='Desktops']")
    const Macbook = await page.locator("//a[normalize-space()='Mac (1)']")

    //mouse hover
    await Desktops.hover()
    await Macbook.hover()

    await page.waitForTimeout(5000)

})