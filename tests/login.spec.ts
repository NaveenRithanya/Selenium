import {test,chromium} from '@playwright/test'

test("Browser launch",async () => {
    const browser = await chromium.launch({headless:false})
    const context = await browser.newContext()
    const page = await context.newPage()
    await page.goto("https://www.facebook.com/login/")
    await page.getByRole('textbox').first().fill('naveen@gmail.com');
    await page.locator('input[type="password"]').fill('password@123');
    await page.getByRole('button', { name: 'Log in' }).click();
    await page.waitForTimeout(4000)
    
})