const { test, expect } = require('@playwright/test')

test('handle checkbox', async ({ page }) => {
    await page.goto("https://testautomationpractice.blogspot.com/")

    await page.locator("//label[normalize-space()='Days:']").scrollIntoViewIfNeeded();
    //await page.locator("//label[normalize-space()='Days:']").waitFor({ state: 'visible' }); //wait động hay còn gọi là dynamic wait/ auto wait
    await page.waitForTimeout(5000);//-> wait cứng (hay còn gọi là Hard Wait / Static Wait)

    //single checkbox
    await page.locator("//input[@id='monday']").check();
    //await page.check("//input[@id='monday']")
    expect(await page.locator("//input[@id='monday']")).toBeChecked();
    expect(await page.locator("//input[@id='monday']").isChecked()).toBeTruthy();
    expect(await page.locator("(//input[@id='sunday'])[1]").isChecked()).toBeFalsy();

    //multiple checkbox
    const checkboxesLocators = [
        "//input[@id='monday']",
        "(//input[@id='sunday'])[1]",
        "//input[@id='tuesday']"
    ];
    for (const locator of checkboxesLocators)//select multiple checkbox
    {
        await page.locator(locator).check();
    }

    await page.waitForTimeout(5000);

    for (const locator of checkboxesLocators)//select multiple checkbox
    {
        if (await page.locator(locator).isChecked()) {
            await page.locator(locator).uncheck();
        }
    }
    await page.waitForTimeout(5000);

    //Câu lệnh for check số lượng checkbox và in ra tên các checkbox

    const checkboxesitems = page.locator("(//div[@class='form-check form-check-inline'])");

    const count = await checkboxesitems.count();

    for (let i = 0; i < count; i++) {
        const text = await checkboxesitems.nth(i).textContent();
        console.log(text);
    }


})