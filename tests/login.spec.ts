import { test, chromium, expect } from '@playwright/test';

test("Facebook Login Automation", async () => {

    const browser = await chromium.launch({ headless: false });
    const context = await browser.newContext();
    const page = await context.newPage();

    await page.goto("https://www.facebook.com/login/");

    // Enter username
    await page.getByRole('textbox').first().fill('naveen@gmail.com');

    // Enter password
    await page.locator('input[type="password"]').fill('password@123');

    // Click Login button
    await page.getByRole('button', { name: 'Log in' }).click();

    // Verify login page navigation or result
    await expect(page).toHaveURL(/facebook/);

    await page.waitForTimeout(3000);

    await browser.close();

});