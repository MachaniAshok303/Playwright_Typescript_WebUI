import { BasePage } from "./BasePage"
import {Page,Locator, expect} from "@playwright/test"
import {CheckOutCompletePage} from "./CheckOutCompletePage"

export class CheckoutOverviewPage extends BasePage
{

readonly pageTitle: Locator;
readonly finish:Locator;
readonly productName:Locator;



constructor(page:Page)
{
    super(page)
    this.pageTitle = page.locator('.title');
    this.finish=page.locator('#finish');
    this.productName=page.locator('.inventory_item_name');
  
}    
 async verifyCheckOutOverviewpageTitle(title: string):Promise<this> {
        await expect(this.pageTitle).toHaveText(title);
        console.log(title)
        return this;
    }
  async verifyingSameProductAdded(Product:string):Promise<CheckOutCompletePage>{

    expect(this.productName).toContainText(Product);
    console.log(Product);
    await this.finish.click();
    return new CheckOutCompletePage(this.page);
  }
}