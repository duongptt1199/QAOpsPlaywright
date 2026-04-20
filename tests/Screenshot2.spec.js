// suing
//screenshot: 'on' in playwwright.config.js
import { test, expect } from '@playwright/test';

test('page screenshots 2', async ({page})=>{
await page.goto("https://www.demoblaze.com/index.html")
await page.getByRole('link', {name: 'Log in'}).click()
await page.locator("//input[@id='loginusername']").fill('pavanol')
await page.locator("//input[@id='loginpassword']").fill('test@123')
await page.getByRole('button', {name: 'Log in'}).click()
})