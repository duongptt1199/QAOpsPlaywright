const {test, expect} =require('@playwright/test')

test('Home page',async ({page}) =>{
    await page.goto('https://www.demoblaze.com/');

    await page.waitForTimeout(2000);//tgian cho toi cau lenh tiep theo


    const pageTitle=page.title()
    console.log('page title is:', pageTitle);

    await expect(page).toHaveTitle('STORE');
    await page.waitForTimeout(2000);


    const pageURL= page.url();
    console.log('page URL is',pageURL)
    await expect(page).toHaveURL('https://www.demoblaze.com/');

    await page.waitForTimeout(3000);

    await page.close();
})
