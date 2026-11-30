/**
 * Test Case: User Registration Flow
 *
 * Tags: @master @sanity @web
 *
 * Steps:
 * 1) Open the application and navigate to Register
 * 2) Verify that the registration page is displayed
 * 3) Enter valid customer details (unique email) and submit the form
 * 4) Verify that registration succeeds with the account-created confirmation
 * 5) Verify that the new account is available through the account navigation
 */

import { test, expect } from '../../fixtures/pageFixtures';
import { RandomDataUtil } from '../../utils/dataGenerator';
import { MyAccountPage } from '../../pages/MyAccountPage';

test('User Registration Flow test @master @sanity @web', async ({ homePage, registerPage }) => {
    const registrationData = RandomDataUtil.generateRegistrationData();

    await test.step('1) Open the application and navigate to Register', async () => {
        await homePage.clickRegister();
    });

    await test.step('2) Verify that the registration page is displayed', async () => {
        const isRegisterPage = await registerPage.isRegisterPageExists();
        expect(isRegisterPage).toBeTruthy();
    });

    let accountPage!: MyAccountPage;

    await test.step('3) Enter valid customer details and submit the registration form', async () => {
        accountPage = await registerPage.completeRegistration(registrationData);
    });

    await test.step('4) Verify that registration succeeds with the account-created confirmation', async () => {
        const isCreated = await accountPage.isAccountCreated();
        const errorMessage = isCreated ? '' : await registerPage.getErrorMessage();
        expect(isCreated, `Expected account-created confirmation but got: "${errorMessage}"`).toBeTruthy();
    });

    await test.step('5) Verify that the new account is available through the account navigation', async () => {
        const isNavVisible = await accountPage.isAccountNavigationVisible();
        expect(isNavVisible).toBeTruthy();
    });

    console.log('✅ ✔️ User registration completed successfully!');
});
