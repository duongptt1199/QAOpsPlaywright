const {test, expect, request} = require('@playwright/test');
const {APiUtils} = require('./utils/APiUtils');
const loginPayLoad = {userEmail:"anshika@gmail.com",userPassword:"Iamking@000"};
const orderPayLoad = {orders:[{country:"Cuba",productOrderedId:"699c11ffef5a289f838ce7b5"}]};
const fakePayloadOrder = {"count":1,"message":"Cart Data Found"}
 
let response;
test.beforeAll( async()=>
{
   const apiContext = await request.newContext();
   const apiUtils = new APiUtils(apiContext,loginPayLoad);
   response =  await apiUtils.createOrder(orderPayLoad);
 
})
 
 
//create order is success
test('@API Place the order', async ({page})=>
{ 
    await page.addInitScript(value => {
 
        window.localStorage.setItem('token',value);
    }, response.token );
await page.goto("https://rahulshettyacademy.com/client");
await page.route('https://rahulshettyacademy.com/api/ecom/user/get-cart-count/*',
async route =>{
    const response = await page.request.fetch(route.request());
    let body = JSON.stringify(fakePayloadOrder)
    route.fulfill({
        response,
        body,

    });
    //intercepting response- API response-> {playwright fake response} -> browser -> render data on front end
}
);
await page.pause();
 await page.locator("button[routerlink*='myorders']").click();
 await page.waitForResponse("https://rahulshettyacademy.com/api/ecom/user/get-cart-count/*")
console.log(await page.locator(".mt-4").textContent())
 
})