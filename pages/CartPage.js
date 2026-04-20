exports.Cart = class Cart {
    constructor(page) {
        this.page = page
        this.numberofproductsInCart = "//tbody/tr/td[2]"
    }
    async checkproductsInCart(ProductName) {
        const productsInCart = await this.page.$$(this.numberofproductsInCart)
        for (const product of productsInCart) {
            if (ProductName === await product.textContent()) {
                return true;
                break;
            }
        }
    }
}