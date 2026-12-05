import { createPet, post } from './support/backend';
import type { Pet } from './support/backend.types';
import { expect, test } from './support/fixtures';
import { open } from './support/session';

test('a routine is added, done from the dashboard and found in the history', async ({
    page,
    account,
}): Promise<void> => {
    const pet: Pet = await createPet(account, 'Toby');

    await open(page, `/pets/${pet.id}/care`);
    await page.getByRole('button', { name: 'Add routine' }).click();
    await page.locator('#title').fill('Breakfast');
    await page.getByRole('button', { name: 'Save routine' }).click();
    await expect(page.getByRole('heading', { name: 'Breakfast' })).toBeVisible();

    await open(page, '/dashboard');
    await page.getByRole('button', { name: 'Mark done: Breakfast, Toby' }).click();
    await page.getByRole('button', { name: 'Save', exact: true }).click();
    await expect(page.getByText('All caught up: nothing is pending.')).toBeVisible();
    await expect(page.getByRole('list', { name: 'Summary' })).toContainText('0Pending routines');

    await post(`/pets/${pet.id}/care/routines`, account.token, {
        type: 'WALK',
        title: 'Evening walk',
        frequency: { period: 'DAILY', timesPerPeriod: 1 },
        timezone: 'UTC',
    });
    await open(page, `/pets/${pet.id}/care/history`);
    await expect(page.getByRole('listitem').filter({ hasText: 'Breakfast' })).toBeVisible();

    await page.getByText('Filter', { exact: true }).click();
    await page.getByRole('group', { name: 'Routine' }).getByText('Evening walk').click();
    await page.getByRole('button', { name: 'Apply filters' }).click();
    await expect(page.getByText('Nothing recorded matches these filters.')).toBeVisible();
    await expect(page).toHaveURL(/routineId=/);
});
