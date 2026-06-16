import { Page, Locator, expect } from "@playwright/test"

export class BasePage {
    protected page: Page;
    constructor(page: Page) {
        this.page = page;
    }



    async takeScreenShot(filename: string) {
        await this.page.screenshot({
            path: `screenshots/${filename}.png`, fullPage: true
        })

        
    }

    async getTitle() {
        await this.page.title();
    }
    async waitForElement(locator: Locator): Promise<void> {
        await locator.waitFor({ state: "visible" });
    }

    async click(locator: Locator): Promise<void> {
        await locator.click();
    }

    async fill(locator: Locator, value: string): Promise<void> {
        await locator.fill(value);
    }

    async verifyText(locator: Locator, expectedText: string): Promise<void> {
        await expect(locator).toHaveText(expectedText);
    }

    protected async chain<T>(action: () => Promise<T>): Promise<T> {
        return action();

    }
}
