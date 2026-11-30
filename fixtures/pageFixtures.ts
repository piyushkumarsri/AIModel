import { test as base } from '@playwright/test';
import dotenv from 'dotenv';
import { HomePage } from '../pages/HomePage';
import { RegisterPage } from '../pages/RegisterPage';
import { MyAccountPage } from '../pages/MyAccountPage';

dotenv.config();

const APP_URL = process.env.WEB_APP_URL || 'https://www.opencart.com/index.php?route=cms/demo';

type PageFixtures = {
    homePage: HomePage;
    registerPage: RegisterPage;
    myAccountPage: MyAccountPage;
};

export const test = base.extend<PageFixtures>({
    homePage: async ({ page }, use) => {
        await page.goto(APP_URL);
        await use(new HomePage(page));
    },
    registerPage: async ({ page }, use) => {
        await use(new RegisterPage(page));
    },
    myAccountPage: async ({ page }, use) => {
        await use(new MyAccountPage(page));
    },
});

test.afterEach(async ({ page, context }) => {
    await page.close();
    await context.close();
});

export { expect } from '@playwright/test';
