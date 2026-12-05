import type { Locator } from '@playwright/test';

import { createPet, post } from './support/backend';
import type { CreatedRecord, Pet } from './support/backend.types';
import { expect, test } from './support/fixtures';
import { pickFirstOfMonth } from './support/pick-first-of-month';
import { open } from './support/session';

test('a vaccine with a next dose reaches the dashboard', async ({
    page,
    account,
}): Promise<void> => {
    const pet: Pet = await createPet(account, 'Luna');

    await open(page, `/pets/${pet.id}/health/vaccinations`);
    await page.getByRole('button', { name: 'Add record' }).click();
    await page.locator('#vaccineName').fill('Rabies');
    // The next dose has to come after the application.
    await pickFirstOfMonth(page, 'Applied on', 1);
    await pickFirstOfMonth(page, 'Next dose');
    await page.getByRole('button', { name: 'Save record' }).click();
    await expect(page.getByRole('heading', { name: 'Rabies' })).toBeVisible();

    await open(page, '/dashboard');

    const vaccines = page.getByRole('region', { name: 'Upcoming vaccines' });

    await expect(vaccines.getByRole('heading', { name: 'Rabies' })).toBeVisible();
    await expect(page.getByRole('list', { name: 'Summary' })).toContainText('1Vaccines to attend');
});

test('the reason a medication was stopped can be corrected', async ({
    page,
    account,
}): Promise<void> => {
    const pet: Pet = await createPet(account, 'Luna');
    const medications: string = `/pets/${pet.id}/health/medications`;
    const { id }: CreatedRecord = await post(medications, account.token, { name: 'Drops' });

    await post(`${medications}/${id}/discontinue`, account.token, {
        endedDate: '2026-01-02',
        discontinuationReason: 'Allergy',
    });
    await open(page, medications);
    await page.getByRole('button', { name: 'Edit' }).click();
    await page.getByLabel(/^Reason for stopping/).fill('Made them sleepy');
    await page.getByRole('button', { name: 'Save changes' }).click();
    await expect(page.getByText('Made them sleepy')).toBeVisible();
});

test('dates in the wrong order are explained before saving', async ({
    page,
    account,
}): Promise<void> => {
    const pet: Pet = await createPet(account, 'Toby');

    await open(page, `/pets/${pet.id}/health/vaccinations`);
    await page.getByRole('button', { name: 'Add record' }).click();
    await page.locator('#vaccineName').fill('Rabies');
    await pickFirstOfMonth(page, 'Applied on');
    await pickFirstOfMonth(page, 'Next dose', 1);
    await page.getByRole('button', { name: 'Save record' }).click();
    await expect(page.getByText('The next dose must be after the application date.')).toBeVisible();
});

test('the weights of a pet are drawn over time', async ({ page, account }): Promise<void> => {
    const pet: Pet = await createPet(account, 'Toby');

    for (const [measuredDate, weightKg] of [
        ['2026-01-01', '8'],
        ['2026-03-01', '10.5'],
        ['2026-09-01', '12'],
    ]) {
        await post(`/pets/${pet.id}/health/weight-records`, account.token, {
            measuredDate,
            weightKg,
        });
    }

    await open(page, `/pets/${pet.id}/health/weight`);

    const chart: Locator = page.getByRole('figure');

    await expect(chart).toContainText('Weight over time');
    await chart.getByRole('button', { name: 'March 1, 2026: 10.5 kg' }).focus();
    await expect(chart.getByText('March 1, 2026', { exact: true })).toBeVisible();
});
