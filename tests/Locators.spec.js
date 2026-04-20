//const {test, expect} = required('@playwright/test')
import { test, expect } from '@playwright/test'

test('Locators', async ({page}) => {
    await page.goto("https://www.demoblaze.com/");

    //click on login button -property
    await page.locator("//a[@id='login2']").click();
    //or : await page.click('id="login2"');
     await page.waitForTimeout(1000);

    //input username and password

    await page.locator("//input[@id='loginusername']").fill("pavanol");
    //or: await page.fill('#loginusername','pavanol')

     await page.waitForTimeout(2000);

    await page.locator("//input[@id='loginpassword']").fill("test@123");
    //or: await page.fill('#loginpassword','test@123')

     await page.waitForTimeout(2000);

    //Click on Login button
    await page.click("//button[normalize-space()='Log in']");
    //or await page.locator("//button[normalize-space()='Log in']"").click();
     await page.waitForTimeout(2000);

    //verify log out link presence
    const LogoutLink = await page.locator("//a[@id='logout2']");
    await expect(LogoutLink).toBeVisible();
    //or await expect("//a[@id='logout2']").toBeVisible();

    await page.waitForTimeout(2000);



    await page.close();

})