const { test, expect } = require('@playwright/test');

test('buil_inLocators', async ({ page }) => {
    await page.goto("https://opensource-demo.orangehrmlive.com/web/index.php/auth/login");

    //page.getByAltText()- to locate an element, usually image, by ít text alternative
    const logo = await page.getByAltText('company-branding');
    await expect(logo).toBeVisible();

    //page.getByPlaceholder()- to locate an input by placeholder
    await page.getByPlaceholder('Username').fill('Admin');

    await page.getByPlaceholder('Password').fill('admin123');

    //page.getByRole()- 
    await page.getByRole('button', { type: 'submit' }).click();

    //page.getByText()
    const name = await page.locator("//p[@class='oxd-userdropdown-name']").textContent();
    await page.waitForSelector(`text=${name.trim()}`);
    await expect(page.getByText(name.trim())).toBeVisible();


    //await expect(page.getByText('name')).toBeVisible();

    //or await expect(page.getByText('official name')).toBeVisible();

    //page.getByLabel()

})