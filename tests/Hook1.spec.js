import { test, expect } from '@playwright/test';


test('Home Page Test', async ({ page }) => {


await page.goto("https://www.demoblaze.com/index.html")

//Login
await page.locator('#login2').click()
await page.locator("//input[@id='loginusername']").fill('pavanol')
await page.locator("//input[@id='loginpassword']").fill('test@123')
await page.locator("//button[normalize-space()='Log in']").click()

//HomePage
const products = await page.$$('.hrefch')
expect(products).toHaveLength(9)

//Logout
await page.locator('#logout2').click()


})

test.only('Add a product to Cart', async ({ page }) => {
    //Login 
await page.locator('#login2').click()
await page.locator("//input[@id='loginusername']").fill('pavanol')
await page.locator("//input[@id='loginpassword']").fill('test@123')
await page.locator("//button[normalize-space()='Log in']").click()

    //Add product to cart
await page.locator("//a[normalize-space()='Samsung galaxy s6']").click()
await page.locator("//a[normalize-space()='Add to cart']").click()

page.on('dialog', async dialog =>{
    expect(dialog.message()).toContain('Product added.')
    await dialog.accept()
})

    //Log out
await page.locator('#logout2').click()

})
