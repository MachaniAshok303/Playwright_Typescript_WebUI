import { expect } from "playwright/test";
import { BasePage } from "./BasePage";
import {CheckOutInformationPage} from "./CheckOutInformationPage";
import { Locator,Page } from "playwright";


export class CheckOutpage extends BasePage
{

readonly pageTitle: Locator;
readonly cartIcon:Locator;
readonly productName:Locator;
readonly checkOut:Locator;


constructor(page:Page)
{
    super(page)
    this.pageTitle = page.locator('.title');
    this.cartIcon=page.locator('.shopping_cart_link');
    this.productName=page.locator('.inventory_item_name');
    this.checkOut=page.locator('#checkout');
}    
 async verifyCheckOutpageOneTitle(title: string):Promise<this> {
        await expect(this.pageTitle).toHaveText(title);
        console.log(title)
        return this;
    }
  async verifyingSameProductAdded(Product:string):Promise<CheckOutInformationPage>{
    expect(this.productName).toContainText(Product);
    console.log(Product);
    await this.checkOut.click();
    return new CheckOutInformationPage(this.page);
  }
}