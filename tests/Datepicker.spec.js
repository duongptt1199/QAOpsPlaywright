const { test, expect } = require('@playwright/test');

test ('Handle Datepicker', async ({page})=>{
await page.goto("https://testautomationpractice.blogspot.com/")

// await page.fill('#datepicker','11/30/2025')

//date picker
const year = "2023"
const month = "March"
const date ='15'

await page.click('#datepicker') // open calendar
while(true)
{
    const currentYear = await page.locator('.ui-datepicker-year').textContent()
    const currentMonth = await page.locator('.ui-datepicker-month').textContent()

    if(currentYear == year && currentMonth ==month)
    {break;}
    //if currentYear != year && currentMonth !=month
    //await page.locator('.ui-icon ui-icon-circle-triangle-e').click() // click Next icon
await page.locator('[title="Prev"]').click()//click Previous icon
}

const dates = await page.$$("//a[@class='ui-state-default'][normalize-space()='1']")
//date selection using loop

// for( const dt of dates)
// {
//     if(await dt.textContent()== date)
//     {
//         await dt.click();
//         break;
//     }
// }

//date selection without loop
await page.click(`//a[normalize-space()='${date}']`)




await page.waitForTimeout(5000);

})