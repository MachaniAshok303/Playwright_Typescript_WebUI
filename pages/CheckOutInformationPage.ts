import { BasePage } from "./BasePage"
import {Page,Locator, expect} from "@playwright/test"
import {CheckoutOverviewPage} from "./CheckoutOverviewPage"

export class CheckOutInformationPage extends BasePage{

    readonly title:Locator;
    readonly firstName:Locator;
    readonly lastName:Locator;
    readonly postalCode:Locator;
    readonly Continue:Locator;

    constructor(page:Page)
    {
        super(page)
        this.title=page.locator(".title")
        this.firstName=page.locator("#first-name");
        this.lastName=page.locator("#last-name");
        this.postalCode=page.locator("#postal-code");
        this.Continue=page.locator("#continue");
    }

    async verifyPageTitle(title:string)
    {
        expect(this.title).toHaveText(title);
        console.log(title);
    }

    async filluserdetails(fn:string,ln:string,pincode:string):Promise<CheckoutOverviewPage>
    {
       await this.firstName.fill(fn);
       await this.lastName.fill(ln);
       await this.postalCode.fill(pincode);
       await this.Continue.click();
       return new CheckoutOverviewPage(this.page) ;
    }
}