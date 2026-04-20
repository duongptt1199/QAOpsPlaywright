const { test, expect } = require('@playwright/test')
test('Keyboard Action', async ({ page }) => {
await page.goto("https://gotranscript.com/text-compare")

// await page.locator('name="text1"').fill("welcome to automation");

await page.type('[name="text1"]', 'welcome to automation')

//Ctrl + A--select text
await page.keyboard.press('Control+A')

//Ctrl + C--copy text
await page.keyboard.press('Control+C')

//tab
await page.keyboard.down('Tab')

//await page.keyboard.up('Tab')


//Ctrl + V--paste text
await page.keyboard.press('Control+V')

await page.waitForTimeout(5000);


})