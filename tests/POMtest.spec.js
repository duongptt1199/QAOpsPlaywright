import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import { Homepage } from '../pages/HomePage';
import { Cart } from '../pages/CartPage';
import { stat } from 'fs';

test('record video', async({page})=> {

//Login using POM
const Login = new LoginPage(page);
await Login.gotoLogInPage();
await Login.Login('SunnyP','Test@123')
await page.waitForTimeout(3000)

//Homepage
const HomePage = new Homepage(page);
await HomePage.AddProductToCard('Samsung galaxy s6');
await page.waitForTimeout(3000)
await HomePage.gotoCart();


//Cart
const cart = new Cart(page)
await page.waitForTimeout(3000)
const status = await cart.checkproductsInCart('Samsung galaxy s6');
expect(await status).toBe(true)


});