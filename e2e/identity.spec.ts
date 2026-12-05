import { buildEmail, createAccount, PASSWORD } from './support/backend';
import type { Account } from './support/backend.types';
import { expect, test } from './support/fixtures';
import { open } from './support/session';

test('a new person registers, logs out and logs in again', async ({ page }): Promise<void> => {
    const email: string = buildEmail();

    await open(page, '/register');
    await page.locator('#email').fill(email);
    await page.locator('#password').fill(PASSWORD);
    await page.getByRole('button', { name: 'Sign up' }).click();
    await expect(page.getByRole('heading', { name: 'Hello!' })).toBeVisible();

    await page.getByRole('button', { name: 'Log out' }).click();
    await page.waitForURL('**/login**');
    await open(page, '/dashboard');
    await expect(page).toHaveURL(/\/login/);

    await page.locator('#email').fill(email);
    await page.locator('#password').fill(PASSWORD);
    await page.getByRole('button', { name: 'Log in' }).click();
    await expect(page).toHaveURL(/\/dashboard$/);
});

test('a wrong password is rejected', async ({ page }): Promise<void> => {
    const account: Account = await createAccount();

    await open(page, '/login');
    await page.locator('#email').fill(account.email);
    await page.locator('#password').fill('not the password at all');
    await page.getByRole('button', { name: 'Log in' }).click();
    await expect(page.getByText('Incorrect email or password.')).toBeVisible();
});
