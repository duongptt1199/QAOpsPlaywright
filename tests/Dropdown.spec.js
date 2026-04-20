const { test, expect } = require('@playwright/test')

test('Handle dropdown', async ({ page }) => {
    await page.goto("https://testautomationpractice.blogspot.com/");
    await page.locator("//label[normalize-space()='Country:']").scrollIntoViewIfNeeded();

    //multiple ways to select option from dropdown 
    //await page.locator("#country").selectOption({ label: "China" }) //label /visible text
    //or await page.locator("#country").selectOption("China")
    //or await page.locator("#country").selectOption({ value: "uk" })//using value
    //or await page.locator("#country").selectOption({index: "1" }) using index (index = 1 ->Canada)
    //or await page.selectOption("#country","China");//úing by text


    // Assertion
    //1) Check number of options in dropdown//approach 1
    // const options = await page.locator("#country option")
    // await expect(options).toHaveCount(10);

    //2) Check number of options in dropdown - approach 2
    // const options = await page.$$("#country option")
    //console.log("Number of options: ", options.length)
    // await expect(options.length).toBe(10);

    //3) Check the presence of value in dropdown --approach 1
    // const contents = await page.locator("#country").textContent();
    // await expect(contents.includes("China")).toBeTruthy();

    //4) Check Presence of value in dropdown - approach 2-using loop
    // const options = await page.$$("#country option")

    // let status = false;

    // for (const option of options) {
    //     //console.log(await option.textContent())
    //     let value = await option.textContent()
    //     if (value.includes("France")) {
    //         status = true;
    //         break;
    //     }
    // }
    // expect(status).toBeTruthy();
    //5)Select option from dropdown - using loop
    const options = await page.$$("#country option")

    for (const option of options) {
        //console.log(await option.textContent())
        let value = await option.textContent()
        if (value.includes("France")) {
           // await page.selectOption("#country", value);
            await page.selectOption('#country',"France");
            break;
        }
    }



    await page.waitForTimeout(5000);
})