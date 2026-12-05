import { expect, test } from './support/fixtures';
import { pickFirstOfMonth } from './support/pick-first-of-month';
import { open } from './support/session';

test('an owner registers, edits, archives and restores a pet', async ({
    page,
    // Requested so the page starts signed in.
    account: _account,
}): Promise<void> => {
    await open(page, '/pets/new');
    await expect(page.getByRole('heading', { name: 'Add a pet' })).toBeVisible();
    await page.locator('#name').fill('Toby');
    await page.getByRole('group', { name: 'Species' }).getByText('Dog').click();
    await page.locator('#breed').fill('Mixed');
    await page.getByRole('group', { name: 'Sex' }).getByText('Male', { exact: true }).click();
    await pickFirstOfMonth(page, 'Birth date');
    await page.getByRole('button', { name: 'Save pet' }).click();
    await expect(page.getByRole('link', { name: 'Toby' })).toBeVisible();

    await page.getByRole('link', { name: 'Toby' }).click();
    await page.getByRole('link', { name: 'Edit profile' }).click();
    await page.locator('#name').fill('Tobias');
    await page.getByRole('button', { name: 'Save changes' }).click();
    await expect(page.getByRole('heading', { name: 'Tobias' })).toBeVisible();

    await page.getByRole('button', { name: 'Archive pet' }).click();
    await page.getByRole('button', { name: 'Confirm' }).click();
    await expect(page.getByRole('button', { name: 'Restore pet' })).toBeVisible();
    await page.getByRole('button', { name: 'Restore pet' }).click();
    await expect(page.getByRole('button', { name: 'Archive pet' })).toBeVisible();
});
