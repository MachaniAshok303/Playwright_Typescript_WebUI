import { test } from '@playwright/test';
import { users } from '../test-data/user';
import { EachpageTitle } from '../test-data/pagetitle';
import { LoginPage } from '../pages/loginPage';
import { CheckOutpage } from '../pages/CheckOutPage';
import { CheckOutInformationPage } from '../pages/CheckOutInformationPage';
import { CheckoutOverviewPage } from '../pages/CheckoutOverviewPage';

test('E2E scenario : User login select and add to cart about the Product', async ({ page }) => {

    const loginPage = new LoginPage(page);

    await loginPage.goto();

    await loginPage .loginWithCredentails(users.standardUser.username,users.standardUser.password)
        .then(p => p.addProduct('Sauce Labs Backpack'))
        .then(p => p.clickOnCartIcon())
        .then(p => p.getProductList())
        .then(p => p.takeScreenShot('CheckOutPage'));

    const checkout = new CheckOutpage(page);

    checkout.verifyCheckOutpageOneTitle(EachpageTitle.Title.YourCart)
        .then(p => p.verifyingSameProductAdded('Sauce Labs Backpack'))
        .then(p => p.verifyPageTitle(EachpageTitle.Title.CheckoutYourInformation));

    const userDetails = new CheckOutInformationPage(page);

    userDetails.filluserdetails('Ashok', 'Machnai', '518360')
        .then(p => p.takeScreenShot('CheckOutInformationPage'));

    const checkoutOverview = new CheckoutOverviewPage(page);
    checkoutOverview.verifyCheckOutOverviewpageTitle(EachpageTitle.Title.CheckoutOverview)
        .then(p => p.verifyingSameProductAdded('Sauce Labs Backpack'))
        .then(p => p.verifyCheckOutCompletePageTitle(EachpageTitle.Title.CheckoutComplete))
        .then(p => p.verifyingThankyouMessage('Thank you for your order!'));
});
