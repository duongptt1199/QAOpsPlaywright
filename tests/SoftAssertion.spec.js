const {test, expect} = require('@playwright/test')

test('Soft Assertion',async ({page})=>{
    await page.goto('https://www.demoblaze.com/index.html')

    //Hard assertion- dừng ngay khi gặp lôi xtaij 1 steps nào đó-> k chạy tiếp các steps sau
    // await expect(page).toHaveTitle('STORE12')
    // await expect(page).toHaveURL("https://www.demoblaze.com/index.html")
    // await expect(page.locator("//a[@id='nava']")).toBeVisible()

    //Soft assertion-> tiếp tục chạy khi gặp lỗi, cho đến khi chạy xong tất cả các step thì mới dừng 
    await expect.soft(page).toHaveTitle('STORE12')
    await expect.soft(page).toHaveURL("https://www.demoblaze.com/index.html")
    await expect.soft(page.locator("//a[@id='nava']")).toBeVisible()




})