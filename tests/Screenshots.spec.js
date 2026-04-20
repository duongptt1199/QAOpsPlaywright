import { test, expect } from '@playwright/test';

test('page screenshots', async ({page})=>{
await page.goto("https://www.demoblaze.com/index.html")
await page.screenshot({path:'tests/screenshot/'+Date.now()+'HomePage.png'})

})


test('Full page screenshots', async ({page})=>{
await page.goto("https://www.demoblaze.com/index.html")
await page.screenshot({path:'tests/screenshot/'+Date.now()+'FullHomepage.png',fullPage:true})
})


test.only('Elecment screenshots', async ({page})=>{
await page.goto("https://www.demoblaze.com/index.html")
await page.locator("//div[@id='tbodyid']//div[1]//div[1]//a[1]//img[1]").screenshot({path:'tests/screenshot/'+Date.now()+'ElementHomePage.png'})
})