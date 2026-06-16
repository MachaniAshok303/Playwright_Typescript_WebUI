// saucelabs
import { Locator, Page } from "@playwright/test";
import { BasePage } from "./BasePage";
import { InventoryPage } from "./InventoryPage";

export class LoginPage extends BasePage {

    readonly username: Locator;
    readonly password: Locator;
    readonly loginButton: Locator;

    constructor(page: Page) {
        super(page)

        this.username = page.locator("#user-name");
        this.password = page.locator("#password");
        this.loginButton = page.locator("#login-button");
    }
      async goto():Promise<this> {
        await this.page.goto("/");
        return this;
    }


    async loginWithCredentails(un: string, pwd: string):Promise<InventoryPage> {
        await this.username.fill(un);
        await this.password.fill(pwd);
        await this.loginButton.click();
        await this.page.waitForURL("https://www.saucedemo.com/inventory.html");
        return new InventoryPage(this.page);
    }


}



