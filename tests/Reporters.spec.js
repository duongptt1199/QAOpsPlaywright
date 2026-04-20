const {test, expect} = require('@playwright/test')

test('Test1', async({page})=>{
    await page.goto("https://www.demoblaze.com/index.html")
    await expect(page).toHaveTitle("STORE")
})

test('Test2', async({page})=>{
    await page.goto("https://opensource-demo.orangehrmlive.com/web/index.php/auth/login")
    await expect(page).toHaveTitle("OrangeHRM")
})

test('Test3', async({page})=>{
    await page.goto("https://demo.nopcommerce.com/")
    await expect(page).toHaveTitle("nopCommerce demo store. Home page titl")
})

// config các loại report bên plawwright config
 // reporter: 'html',
  //reporter: [['json',{outputFile:'results.json'}]],
  //reporter: [['junit',{outputFile:'results.xml'}]],
   // reporter: 'list',     // reporter: 'line',
    // reporter: 'dot',
// hoặc có thể viết bằng câu lệnh ở terminal ->npx playwright test Reporters.spec.js --project chromium --reporter=list/line/dot/json

