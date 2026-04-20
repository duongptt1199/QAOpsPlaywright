const { test, expect } = require('@playwright/test')

test('handle Inputbox', async ({ page }) => {
    await page.goto("https://demo.nopcommerce.com/register?returnUrl=%2F")

    //input box - first name
    //cần check xem field đáy có trống và có hco edit không trước khi nhập data
    await expect(page.locator("//input[@id='FirstName']")).toBeVisible();
    await expect(page.locator("//input[@id='FirstName']")).toBeEmpty();
    await expect(page.locator("//input[@id='FirstName']")).toBeEditable();
    await expect(page.locator("//input[@id='FirstName']")).toBeEnabled();
    //check nhập data
    await page.locator("//input[@id='FirstName']").fill("John")
    //await page.fill("//input[@id='FirstName']","John");
    await page.waitForTimeout(5000);//pausing code
})