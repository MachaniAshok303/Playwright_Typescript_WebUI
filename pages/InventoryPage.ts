import { Page, Locator } from "@playwright/test"

import { BasePage } from "./BasePage";
import { CartPage } from "./cartPage";


export class InventoryPage extends BasePage {
    readonly inventoryItems: Locator;
    readonly cartIcon: Locator;

    constructor(page: Page) {
        super(page);
        this.inventoryItems = page.locator('.inventory_item');

        this.cartIcon = page.locator('.shopping_cart_link');
    }
    // Dynamic Locators

    private productCard(productName: string): Locator {

        return this.inventoryItems.filter({ has: this.page.locator('.inventory_item_name', { hasText: productName }) });
    }
    private addToCartBtn(productName: string): Locator {
        return this.productCard(productName).getByRole('button', { name: 'Add to cart' });
    }


    // Actions

    async addProduct(productName: string):Promise<this> {
        await this.addToCartBtn(productName).click()
        return this
    }
    async clickOnCartIcon(): Promise<CartPage> {
        await this.cartIcon.click();

        return new CartPage(this.page);
    }

    // incase you need to fetch all products
    // async addAllSauceLabsProducts(): Promise<void> {
    //     const products = this.page.locator('.inventory_item');

    //     const count = await products.count();

    //     for (let i = 0; i < count; i++) {
    //         const product = products.nth(i);
    //         const name = await product.locator('.inventory_item_name').textContent();

    //         if (name?.includes('Sauce Labs')) {
    //             const button = product.getByRole('button', { name: /Add to cart/i });

    //             if (await button.isVisible()) {
    //                 await button.click();
    //                 console.log(`Added: ${name}`);
    //             }
    //         }
    //     }
    // }

}


