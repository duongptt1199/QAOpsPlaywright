const { test, expect } = require('@playwright/test')
test('Single File', async ({ page }) => {
    await page.goto("https://testautomationpractice.blogspot.com/")

    await page.waitForSelector("//input[@id='singleFileInput']");

    //await page.locator("//input[@id='uploadFile']").click()
    await page.locator("//input[@id='singleFileInput']").setInputFiles('tests/uploadFiles/pop1.csv')
    await page.locator("//button[normalize-space()='Upload Single File']")
    await page.waitForTimeout(5000)



})


test.only('Multiple File', async ({ page }) => {
    await page.goto("https://testautomationpractice.blogspot.com/")
    await page.locator("//input[@id='multipleFilesInput']")
        .setInputFiles(['tests/uploadFiles/pop1.csv',
            'tests/uploadFiles/Image1.png'])

    await page.locator("//button[normalize-space()='Upload Multiple Files']").click()
    await page.waitForTimeout(5000)
    expect(await page.locator("//div[@id='HTML15']//br[1]")).toHaveText('Image1.png, Size: 524942 bytes, Type: image/png')
    expect(await page.locator("//div[@id='HTML15']//br[1]")).toHaveText('pop1.csv, Size: 71 bytes, Type: text/csv')
    await page.waitForTimeout(5000)

    //Removing files
    await page.locator("//input[@id='multipleFilesInput']").setInputFiles([])
    await page.waitForTimeout(5000)

    expect(await page.locator("//p[@id='multipleFilesStatus']")).toHaveText('No files selected.')

    await page.waitForTimeout(5000)

})