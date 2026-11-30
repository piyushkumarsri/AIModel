import { Page, Locator } from '@playwright/test';
import { MyAccountPage } from './MyAccountPage';

export interface RegistrationData {
    username: string;
    firstname: string;
    lastname: string;
    email: string;
    country: string;
    password: string;
}

export class RegisterPage {
    private readonly page: Page;

    // Locators
    private readonly txtUsername: Locator;
    private readonly txtFirstname: Locator;
    private readonly txtLastname: Locator;
    private readonly txtEmail: Locator;
    private readonly drpCountry: Locator;
    private readonly txtPassword: Locator;
    private readonly btnRegister: Locator;
    private readonly hdgRegister: Locator;
    private readonly alertDanger: Locator;

    constructor(page: Page) {
        this.page = page;

        // Initialize locators with CSS selectors
        this.txtUsername = page.locator('#input-username');
        this.txtFirstname = page.locator('#input-firstname');
        this.txtLastname = page.locator('#input-lastname');
        this.txtEmail = page.locator('#input-email');
        this.drpCountry = page.locator('#input-country');
        this.txtPassword = page.locator('#input-password');
        this.btnRegister = page.getByRole('button', { name: 'Register', exact: true });
        this.hdgRegister = page.getByRole('heading', { name: 'Register for OpenCart account' });
        this.alertDanger = page.locator('.alert-danger');
    }

    /**
     * Fills the complete registration form and submits it
     * @param data - Registration details for the new customer
     * @returns Promise<MyAccountPage> - Instance of the account page after registration
     */
    async completeRegistration(data: RegistrationData): Promise<MyAccountPage> {
        try {
            await this.txtUsername.fill(data.username);
            await this.txtFirstname.fill(data.firstname);
            await this.txtLastname.fill(data.lastname);
            await this.txtEmail.fill(data.email);
            await this.drpCountry.selectOption({ label: data.country });
            await this.txtPassword.fill(data.password);
            await this.btnRegister.filter({ visible: true }).first().click();
            await this.page.waitForLoadState('domcontentloaded');
            return new MyAccountPage(this.page);
        } catch (error) {
            console.log(`Error completing registration: ${error}`);
            throw error;
        }
    }

    /**
     * Verifies the registration page is displayed
     * @returns Promise<boolean> - true if the registration form is visible
     */
    async isRegisterPageExists(): Promise<boolean> {
        try {
            return await this.hdgRegister.isVisible();
        } catch (error) {
            console.log(`Error checking registration page: ${error}`);
            return false;
        }
    }

    /**
     * Returns the error message shown after a failed registration submission
     * @returns Promise<string> - The visible alert text, or an empty string
     */
    async getErrorMessage(): Promise<string> {
        try {
            return (await this.alertDanger.innerText()).trim();
        } catch {
            return '';
        }
    }
}
