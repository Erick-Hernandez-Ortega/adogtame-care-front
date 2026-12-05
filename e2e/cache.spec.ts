import type { Locator, Page } from '@playwright/test';

import { createAccount, createPet } from './support/backend';
import type { Account } from './support/backend.types';
import { expect, test } from './support/fixtures';
import { pickFirstOfMonth } from './support/pick-first-of-month';
import { open } from './support/session';

async function goHome(page: Page): Promise<void> {
    await page
        .getByRole('navigation', { name: 'Main' })
        .getByRole('link', { name: 'Home' })
        .click();
    await expect(page.getByRole('heading', { name: 'Hello!' })).toBeVisible();
}

// Only the first page is loaded: everything else moves within the application, so
// whatever is shown comes through the cache.
test('changes show up on pages visited before', async ({ page, account }): Promise<void> => {
    await createPet(account, 'Toby');
    await open(page, '/dashboard');

    const pending: Locator = page.getByRole('region', { name: 'Pending today' });
    const vaccines: Locator = page.getByRole('region', { name: 'Upcoming vaccines' });

    await expect(pending).toContainText('There are no care routines yet');
    await page.getByRole('link', { name: 'Toby' }).click();
    await page
        .getByRole('navigation', { name: 'Pet sections' })
        .getByRole('link', { name: 'Care', exact: true })
        .click();
    await page.getByRole('button', { name: 'Add routine' }).click();
    await page.locator('#title').fill('Breakfast');
    await page.getByRole('button', { name: 'Save routine' }).click();
    await expect(page.getByRole('heading', { name: 'Breakfast' })).toBeVisible();
    await goHome(page);
    await expect(pending.getByRole('heading', { name: 'Breakfast' })).toBeVisible();

    await page.getByRole('link', { name: 'Toby' }).first().click();
    await page
        .getByRole('navigation', { name: 'Pet sections' })
        .getByRole('link', { name: 'Health', exact: true })
        .click();
    await page.getByRole('link', { name: 'Vaccines', exact: true }).click();
    await page.getByRole('button', { name: 'Add record' }).click();
    await page.locator('#vaccineName').fill('Rabies');
    await pickFirstOfMonth(page, 'Applied on', 1);
    await pickFirstOfMonth(page, 'Next dose');
    await page.getByRole('button', { name: 'Save record' }).click();
    await expect(page.getByRole('heading', { name: 'Rabies' })).toBeVisible();
    await goHome(page);
    await expect(vaccines.getByRole('heading', { name: 'Rabies' })).toBeVisible();

    await page.getByRole('link', { name: 'Toby' }).first().click();
    await page.getByRole('link', { name: 'Edit profile' }).click();
    await page.locator('#name').fill('Tobias');
    await page.getByRole('button', { name: 'Save changes' }).click();
    await expect(page.getByRole('heading', { name: 'Tobias' })).toBeVisible();
    await goHome(page);
    await expect(page.getByRole('heading', { name: 'Tobias' })).toBeVisible();
    await expect(pending).toContainText('Tobias');
});

test('another account never sees what was cached', async ({ page, account }): Promise<void> => {
    await createPet(account, 'Secreto');

    const other: Account = await createAccount();

    await open(page, '/dashboard');
    await expect(page.getByRole('link', { name: 'Secreto' }).first()).toBeVisible();
    await page.getByRole('button', { name: 'Log out' }).click();
    await page.waitForURL('**/login**');
    await page.locator('#email').fill(other.email);
    await page.locator('#password').fill(other.password);
    await page.getByRole('button', { name: 'Log in' }).click();
    await expect(page.getByRole('heading', { name: 'Hello!' })).toBeVisible();
    await expect(page.getByText('You have no pets yet')).toBeVisible();
    await expect(page.getByText('Secreto')).toHaveCount(0);
});
