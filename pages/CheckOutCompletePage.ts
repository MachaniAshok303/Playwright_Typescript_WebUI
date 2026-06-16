import { BasePage } from "./BasePage"
import {Page,Locator, expect} from "@playwright/test"


export class CheckOutCompletePage extends BasePage
{

readonly pageTitle: Locator;
readonly thanqMsg:Locator;



constructor(page:Page)
{
    super(page)
    this.pageTitle = page.locator('.title');
    this.thanqMsg=page.locator('.complete-header');
  
}    
 async verifyCheckOutCompletePageTitle(title: string):Promise<this> {
        await expect(this.pageTitle).toHaveText(title);
        return this;
    }
  async verifyingThankyouMessage(message:string):Promise<this>{

    
    expect(this.thanqMsg).toContainText(message);
    console.log(message);
    return this
  }
}