import type { Locator } from '@playwright/test';

import { createPet, post } from './support/backend';
import type { Pet } from './support/backend.types';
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
});
