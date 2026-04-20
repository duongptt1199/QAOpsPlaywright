const { test, expect } = require('@playwright/test')
test.skip('Alert with OK', async ({ page }) => {
    await page.goto("https://testautomationpractice.blogspot.com/");

    //Enable alert handling// dialog wwindow handle

    page.on('dialog', async dialog => {//câu lệnh chức năng xử lí cảnh báo
        expect(dialog.type()).toContain('alert')
        expect(dialog.message()).toContain('I am an alert box')
        await dialog.accept();
    })
    await page.waitForTimeout(5000);

    await page.locator("//button[@id='alertBtn']").click();
    await page.waitForTimeout(5000);

});

test.skip('confirmation dialog alert with OK and Cancel button', async ({ page }) => {
    await page.goto("https://testautomationpractice.blogspot.com/");

    //Enable window dialog handler
    page.on('dialog', async dialog => {

        expect(dialog.type()).toContain('confirm');
        expect(dialog.message()).toContain('Press a button!');
        await dialog.accept();//close by using OK button
        // await dialog.dismiss();// close by using cancel button
        await page.waitForTimeout(5000);
    })

    await page.locator("//button[@id='confirmBtn']").click()
    await expect(page.locator("//p[@id='demo']")).toHaveText("You pressed OK!")

    await page.waitForTimeout(5000);

})


test('Prompt Dialog', async ({ page }) => {
    await page.goto("https://testautomationpractice.blogspot.com/");

    //Enable window dialog handler
    page.on('dialog', async dialog => {

        expect(dialog.type()).toContain('prompt');
        expect(dialog.message()).toContain('Please enter your name:');
        expect(dialog.defaultValue()).toContain('Harry Potter')

        await dialog.accept('John');//change the value in the textbox when using prompt dialog
// if don't want to change value, use the command below:
        // await dialog.accept();//close by using OK button
        // await dialog.dismiss();// close by using cancel button
        await page.waitForTimeout(5000);
    })

    await page.locator("//button[@id='promptBtn']").click()
    await expect(page.locator("//p[@id='demo']")).toHaveText("Hello John! How are you today?")


    await page.waitForTimeout(5000);

})

