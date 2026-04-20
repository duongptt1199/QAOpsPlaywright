const { expect } = require("@playwright/test");

exports.Homepage = class Homepage {
    constructor(page) {
        this.page = page;
        this.productlist = "//div[@id='tbodyid']/div/div/div/h4/a";
        this.addtoCartbtn = "//a[normalize-space()='Add to cart']"
        this.Cart = "#cartur"
    }

    async AddProductToCard(ProductName) {
        const productlist = await this.page.$$(this.productlist);
        for (const product of productlist) {
            if (ProductName === await product.textContent()) {
                await product.click()
                break;
            }
        }
        await this.page.on('dialog', async dialog => {
           if(dialog.message().includes('Product added')){
            await dialog.accept()
           }
        }
        )
        await this.page.locator(this.addtoCartbtn).click()
    }
    async gotoCart(){
await this.page.locator(this.Cart).click()
    }
}