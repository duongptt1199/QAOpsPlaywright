const { test, expect } = require('@playwright/test')

test('auto suggest dropdown', async ({ page }) => {

    await page.goto("https://www.redbus.in/")
    await page.waitForTimeout(5000);

    const field = await page.locator("//input[@id='srcDest']").fill('Delhi')

    await page.waitForTimeout(5000);
    await page.waitForSelector("//div[@aria-label='Search suggestions']")// đợi hiển thị các options

    const fromCityOptions = await page.$$("//div[@aria-label='Search suggestions']")


    for (let option of fromCityOptions) {
        const value = await option.textContent()
        console.log(value);
        // if (value.includes('Anand Vihar'))
        //     await option.click()
        // break

    }
    await page.waitForTimeout(5000);
})