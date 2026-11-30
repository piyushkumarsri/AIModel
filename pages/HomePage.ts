import { Page, Locator } from '@playwright/test';
import { RegisterPage } from './RegisterPage';

export class HomePage {
    private readonly page: Page;

    // Locators
    private readonly lnkRegister: Locator;

    constructor(page: Page) {
        this.page = page;

        // Initialize locators with CSS selectors
        this.lnkRegister = page.getByRole('link', { name: 'Register', exact: true });
    }

    /**
     * Clicks the Register link in the top navigation
     * @returns Promise<RegisterPage> - Instance of the registration page
     */
    async clickRegister(): Promise<RegisterPage> {
        await this.lnkRegister.filter({ visible: true }).first().click();
        return new RegisterPage(this.page);
    }
}
