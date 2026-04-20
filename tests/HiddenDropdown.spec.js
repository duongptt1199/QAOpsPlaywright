const {test, expect}= require('@playwright/test')

test('Hidden dropdown', async ({page})=>{
    await page.goto("https://opensource-demo.orangehrmlive.com/web/index.php/auth/login")
    await page.locator("//input[@placeholder='Username']").fill('Admin')
    await page.locator("//input[@placeholder='Password']").fill('admin123')
    await page.locator("//button[normalize-space()='Login']").click()
    await page.locator("//span[@class='oxd-text oxd-text--span oxd-main-menu-item--name'][normalize-space()='PIM']").click()
    //click on dropdown
    await page.locator("//div[7]//div[1]//div[2]//div[1]//div[1]//div[2]//i[1]").click()

     //waiting for options
   
    const options = await page.$$("//div[@role='listbox']")

    for(let option of options)
    {
        const subunit = await option.textContent()
        console.log(subunit);
        if (
            subunit.includes('Development')
        )
        {
        await option.click()
        break
        }
    }





    await page.waitForTimeout(5000);
})