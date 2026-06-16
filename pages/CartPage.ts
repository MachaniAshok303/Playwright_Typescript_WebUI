import { BasePage } from "./BasePage"
import { InventoryPage } from "./InventoryPage"
import {CheckOutpage} from "./CheckOutPage"

import {Locator,Page} from "@playwright/test"

export class CartPage extends BasePage{

    readonly CratICon:Locator;


    constructor(page:Page)
    {
      super(page)

      this.CratICon=this.page.locator(".shopping_cart_link");
    }

    async getProductList(): Promise<CheckOutpage>
    {
        await this.CratICon.click();
        return new CheckOutpage(this.page);
    }
    
}
