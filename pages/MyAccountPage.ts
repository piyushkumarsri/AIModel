import { Page, Locator } from '@playwright/test';

export class MyAccountPage {
    private readonly page: Page;

    // Locators
    private readonly hdgSuccess: Locator;
    private readonly lnkMyAccount: Locator;
    private readonly lnkLogout: Locator;

    constructor(page: Page) {
        this.page = page;

        // Initialize locators with CSS selectors
        this.hdgSuccess = page.getByRole('heading', { name: /Your Account Has Been Created/i });
        this.lnkMyAccount = page.getByRole('link', { name: 'My Account' });
        this.lnkLogout = page.getByRole('link', { name: 'Logout' });
    }

    /**
     * Verifies the account-created confirmation is displayed
     * @returns Promise<boolean> - true if the success heading is visible
     */
    async isAccountCreated(): Promise<boolean> {
        try {
            return await this.hdgSuccess.isVisible();
        } catch (error) {
            console.log(`Error checking account confirmation: ${error}`);
            return false;
        }
    }

    /**
     * Returns the account-created confirmation text
     * @returns Promise<string> - The confirmation heading text
     */
    async getAccountCreatedMessage(): Promise<string> {
        try {
            return (await this.hdgSuccess.innerText()).trim();
        } catch {
            return '';
        }
    }

    /**
     * Verifies the authenticated account navigation is available
     * @returns Promise<boolean> - true if My Account and Logout options are visible
     */
    async isAccountNavigationVisible(): Promise<boolean> {
        try {
            const myAccountVisible = await this.lnkMyAccount.filter({ visible: true }).first().isVisible();
            const logoutVisible = await this.lnkLogout.filter({ visible: true }).first().isVisible();
            return myAccountVisible && logoutVisible;
        } catch (error) {
            console.log(`Error checking account navigation: ${error}`);
            return false;
        }
    }
}
