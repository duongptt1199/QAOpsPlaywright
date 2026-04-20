const { test, expect } = require('@playwright/test')

test('Boostrap dropdown', async ({ page }) => {
    await page.goto("https://www.jquery-az.com/boots/demo.php?ex=63.0.2/")
    await page.locator('.multiselect').click()

    //1)find the number value in dropdown 
    // const options = await page.locator('ul>li label input')
    // await expect(options).toHaveCount(11);

    //Using JS array
    // const options = await page.$$('ul>li label input')
    // await expect(options.length).toBe(11)

    //3) select options from dropdown 
    // const options = await page.$$('ul>li label ')
    // for (let option of options) {
    //     const value = await option.textContent();
    //     // console.log("value is:", value)
    //     if (value.includes("Angular") || value.includes("Java")) // 
    //     {
    //         await option.click();
    //         break;//nếu k đặt break ở đay thì nó sẽ luôn chạy vòng lặp for/ dặt break để nó ngắt khi đã tìm thấy kết qur phù hợp vs đièu kiện 
    //     }
    // }


    //deselect options
        const options = await page.$$('ul>li label ')
    for (let option of options) {
        const value = await option.textContent();
        // console.log("value is:", value)
        if (value.includes('HTML') || value.includes('CSS')) // 
        {
            await option.click();
        }
    }



    await page.waitForTimeout(5000)
})