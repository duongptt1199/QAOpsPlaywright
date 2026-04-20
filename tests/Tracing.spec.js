import { test, expect } from '@playwright/test';
test('Trace view', async({page})=> {
await page.goto("https://www.demoblaze.com/index.html")
await page.getByRole('link', {name: 'Log in'}).click()
await page.locator("//input[@id='loginusername']").fill('pavanol')
await page.locator("//input[@id='loginpassword']").fill('test@123')
await page.getByRole('button', {name: 'Log in'}).click()
await expect(page.locator('#logout')).toBeVisible()
});