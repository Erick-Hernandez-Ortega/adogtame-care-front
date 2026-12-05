import type { Locator } from '@playwright/test';

import { createPet, post } from './support/backend';
import type { CreatedRecord, Pet } from './support/backend.types';
import { expect, test } from './support/fixtures';
import { open } from './support/session';
import { goToSection } from './support/sidebar';

test('my pets keeps the archived ones apart', async ({ page, account }): Promise<void> => {
    await createPet(account, 'Toby');

    const old: Pet = await createPet(account, 'Rex');

    await post(`/pets/${old.id}/archive`, account.token);
    await open(page, '/dashboard');
    await goToSection(page, 'My pets');

    const active: Locator = page.getByRole('region', { name: 'Active' });
    const archived: Locator = page.getByRole('region', { name: 'Archived' });

    await expect(active.getByRole('link', { name: 'Toby' })).toBeVisible();
    await expect(archived.getByRole('link', { name: 'Rex' })).toBeVisible();
    await expect(active.getByRole('link', { name: 'Rex' })).toHaveCount(0);

    const search: Locator = page.getByRole('searchbox', {
        name: 'Search by name, breed or species',
    });

    await search.fill('rex');
    await expect(page.getByRole('link', { name: 'Toby' })).toHaveCount(0);
    await expect(archived.getByRole('link', { name: 'Rex' })).toBeVisible();
    await search.fill('zzz');
    await expect(page.getByRole('status')).toContainText('No pet matches');
});

test('care across pets marks routines and gathers the history', async ({
    page,
    account,
}): Promise<void> => {
    for (const name of ['Toby', 'Luna']) {
        const pet: Pet = await createPet(account, name);

        await post(`/pets/${pet.id}/care/routines`, account.token, {
            type: 'WALK',
            title: `Walk ${name}`,
            frequency: { period: 'DAILY', timesPerPeriod: 1 },
            timezone: 'America/Mexico_City',
        });
    }

    await open(page, '/dashboard');
    await goToSection(page, 'Care');

    const toby: Locator = page.getByRole('region', { name: 'Toby' });

    await expect(toby).toContainText('0 of 1 today');
    await toby.getByRole('button', { name: 'Mark done: Walk Toby, Toby' }).click();
    await toby.getByRole('button', { name: 'Save' }).click();
    await expect(toby).toContainText('1 of 1 today');
    await expect(page.getByRole('region', { name: 'Luna' })).toContainText('0 of 1 today');
    await page.getByRole('link', { name: 'History', exact: true }).click();
    await expect(page.getByText('Walk Toby · Toby')).toBeVisible();
});

test('health across pets shows what matters of each one', async ({
    page,
    account,
}): Promise<void> => {
    const pet: Pet = await createPet(account, 'Toby');

    await createPet(account, 'Luna');
    await post(`/pets/${pet.id}/health/allergies`, account.token, {
        allergen: 'Pollen',
        category: 'ENVIRONMENTAL',
        severity: 'MILD',
    });

    for (const day of ['01', '02', '03', '04']) {
        await post(`/pets/${pet.id}/health/weight-records`, account.token, {
            weightKg: `1${day}`,
            measuredDate: `2026-01-${day}`,
        });
    }

    await open(page, '/dashboard');
    await goToSection(page, 'Health');
    await expect(page.getByRole('region', { name: 'Upcoming vaccines' })).toBeVisible();

    const toby: Locator = page.getByRole('region', { name: 'Toby' });

    await page.getByRole('link', { name: 'Allergies', exact: true }).click();
    await expect(toby.getByRole('heading', { name: 'Pollen' })).toBeVisible();
    await expect(page.getByRole('region', { name: 'Luna' })).toContainText('no records yet');
    await page.getByRole('link', { name: 'Weight', exact: true }).click();
    await expect(toby.getByRole('heading', { name: '104 kg' })).toBeVisible();
    await expect(toby.getByRole('heading', { name: '101 kg' })).toHaveCount(0);
    await expect(toby).toContainText('Records not shown here: 1');
});

test('the progress of a pet adds up what was expected and done', async ({
    page,
    account,
}): Promise<void> => {
    const pet: Pet = await createPet(account, 'Toby');
    const routine: CreatedRecord = await post(`/pets/${pet.id}/care/routines`, account.token, {
        type: 'WALK',
        title: 'Walk',
        frequency: { period: 'DAILY', timesPerPeriod: 2 },
        timezone: 'UTC',
    });

    await post(`/pets/${pet.id}/care/routines/${routine.id}/activities`, account.token, {
        completedAt: new Date().toISOString(),
        timezone: 'UTC',
    });
    await open(page, `/pets/${pet.id}/care`);
    await page.getByRole('link', { name: 'Progress', exact: true }).click();

    const report: Locator = page.getByRole('region', { name: 'Expected and done' });

    await expect(report).toContainText('Done 1 of 2');
    await expect(report).toContainText('Missed: 1');
});

test('the calendar lays out what is coming', async ({ page, account }): Promise<void> => {
    const pet: Pet = await createPet(account, 'Toby');

    await post(`/pets/${pet.id}/care/routines`, account.token, {
        type: 'WALK',
        title: 'Walk',
        frequency: { period: 'DAILY', timesPerPeriod: 1 },
        timezone: 'America/Mexico_City',
    });
    await post(`/pets/${pet.id}/care/routines`, account.token, {
        type: 'HYGIENE',
        title: 'Bath',
        frequency: { period: 'WEEKLY', timesPerPeriod: 1 },
        timezone: 'America/Mexico_City',
    });
    await post(`/pets/${pet.id}/health/vaccination-records`, account.token, {
        vaccineName: 'Rabies',
        appliedDate: '2025-01-01',
        nextDueDate: '2025-12-31',
    });
    await open(page, '/dashboard');
    await goToSection(page, 'Calendar');
    await expect(page.getByRole('region', { name: 'Past their date' })).toContainText('Rabies');
    await expect(page.getByRole('region', { name: /^Today, / })).toContainText('0 of 1 today');
    await expect(page.getByRole('heading', { name: 'Walk', exact: true })).toHaveCount(0);
    await expect(page.getByText('Walk', { exact: true })).toHaveCount(7);
});
