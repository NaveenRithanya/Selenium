import { test, expect } from '@playwright/test';

test('test', async ({ page }) => {
  await page.goto('https://www.facebook.com/');
  await page.getByRole('link', { name: 'Create new account' }).click();
  await page.getByRole('textbox', { name: 'Name First name Surname' }).click();
  await page.getByRole('textbox', { name: 'Name First name Surname' }).fill('mohanraj');
  await page.getByRole('textbox', { name: 'Surname', exact: true }).click();
  await page.getByRole('textbox', { name: 'Surname', exact: true }).fill('raj');
  await page.getByRole('combobox', { name: 'Select day' }).click();
  await page.getByRole('option', { name: '5', exact: true }).click();
  await page.getByRole('combobox', { name: 'Select month' }).click();
  await page.getByRole('option', { name: 'January' }).click();
  await page.getByRole('combobox', { name: 'Select year' }).click();
  await page.getByRole('option', { name: '2026' }).click();
  await page.getByRole('combobox', { name: 'Gender' }).click();
  await page.getByRole('option', { name: 'Male', exact: true }).click();
  await page.getByRole('textbox', { name: 'Mobile number or email' }).click();
  await page.getByRole('textbox', { name: 'Mobile number or email' }).fill('7200369962');
  await page.getByRole('textbox', { name: 'Password Password' }).click();
  await page.getByRole('textbox', { name: 'Password Password' }).fill('password2123');
  await page.getByRole('button', { name: 'Submit' }).click();
});