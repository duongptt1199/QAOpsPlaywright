const { test, expect } = require("@playwright/test")

test('Multi selec dropdown', async ({ page }) => {
    await page.goto("https://testautomationpractice.blogspot.com/");

    await page.locator("//label[normalize-space()='Colors:']").scrollIntoViewIfNeeded();


    //select multiple options from multi select dropdwon 
    // await page.selectOption("#colors",['Blue', 'Red', 'Yellow'])

    //Assertions
    //1)Check number of options in dropdwon 
    // const options = await page.locator("#colors option")
    // await expect(options).toHaveCount(7);

    //2) Check number of options in dropdown using JS array
    // const options = await page.$$("#colors option")
    // console.log("Number of option:", options.length)
    // await expect(options.length).toBe(7);

    //3) check presence of value in the dropdown
    const content = await page.locator("#colors").textContent()
    await expect(content.includes('Blue')).toBeTruthy();
    await expect(content.includes('Black')).toBeFalsy();


    await page.waitForTimeout(5000);
})