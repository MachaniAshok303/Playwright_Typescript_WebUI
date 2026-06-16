import { LoginPage } from "../pages/loginPage";
import { InventoryPage } from "../pages/InventoryPage";
import { CartPage } from "../pages/cartPage";
import { CheckOutpage } from "../pages/CheckOutPage";
import { CheckOutInformationPage } from "../pages/CheckOutInformationPage";
import { Locator,Page } from "playwright";
import { users } from "../test-data/user";
import { test, expect } from '@playwright/test';


test("Login Success", async ({page}) => {

    const loginPage=new LoginPage(page);
    await loginPage.goto();

    const InventoryPage=await loginPage.loginWithCredentails(users.standardUser.username,
        users.standardUser.password)

   const CartPage=await InventoryPage.addProduct('Sauce Labs Backpack')
   .then(_ => _.clickOnCartIcon());

        
   const CheckOutpage=await CartPage.getProductList();
   await CheckOutpage.takeScreenShot(`CheckOutpage`);

   const CheckOutInformationPage=await CheckOutpage.verifyCheckOutpageOneTitle('Checkout: Overview')
    .then(_ =>_.verifyingSameProductAdded('Sauce Labs Backpack'));
    await CheckOutInformationPage.filluserdetails('Ashok','Machnai','518360');
    await CheckOutInformationPage.takeScreenShot('CheckOutInformationPage');
})