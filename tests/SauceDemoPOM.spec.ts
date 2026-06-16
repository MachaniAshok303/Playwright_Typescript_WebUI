import { test, expect } from '@playwright/test';
import { users } from '../test-data/user';
import {EachpageTitle} from '../test-data/pagetitle'
import { LoginPage } from '../pages/loginPage';

test('E2E scenario :User login select and add to cart about the Product', async ({ page }) => {

    const loginPage =  new LoginPage(page);

    await loginPage.goto();

    const inventoryPage = await loginPage.loginWithCredentails( users.standardUser.username,users.standardUser.password);

    await inventoryPage.addProduct('Sauce Labs Backpack');

    const cartPage = await inventoryPage.clickOnCartIcon();

    const checkOutPage = await cartPage.getProductList();
    await checkOutPage.takeScreenShot('CheckOutPage');
    await checkOutPage.verifyCheckOutpageOneTitle(EachpageTitle.Title.YourCart);
    
    const checkOutInformationPage =await checkOutPage.verifyingSameProductAdded( 'Sauce Labs Backpack');
    await checkOutInformationPage.verifyPageTitle(EachpageTitle.Title.CheckoutYourInformation);
   
    const CheckoutOverviewPage=await checkOutInformationPage.filluserdetails('Ashok','Machnai','518360');
     await checkOutInformationPage.takeScreenShot('CheckOutInformationPage');
     await CheckoutOverviewPage.verifyCheckOutOverviewpageTitle(EachpageTitle.Title.CheckoutOverview)
    
     const CheckOutCompletePage=await CheckoutOverviewPage.verifyingSameProductAdded('Sauce Labs Backpack');
     await CheckOutCompletePage.verifyCheckOutCompletePageTitle(EachpageTitle.Title.CheckoutComplete);
     await CheckOutCompletePage.verifyingThankyouMessage('Thank you for your order!');

})