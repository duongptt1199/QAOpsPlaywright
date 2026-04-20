const { test, expect } = require('@playwright/test')

test('Handle Radio button', async ({ page }) => {
    await page.goto("https://demo.nopcommerce.com/register?returnUrl=%2F")
    await page.waitForTimeout(5000);
    //raidio button
    await page.locator("//input[@id='gender-female']").check();//Female
    //await page.check("//input[@id='gender-female']");
    await page.waitForTimeout(5000);
    await expect(page.locator("//input[@id='gender-female']")).toBeChecked();
    await page.waitForTimeout(5000);
    await expect(page.locator("//input[@id='gender-female']").isChecked()).toBeTruthy();

    await expect(await page.locator("//input[@id='gender-male']").isChecked()).toBeFalsy();

    await page.waitForTimeout(5000);//pausing code
    await page.close()
})