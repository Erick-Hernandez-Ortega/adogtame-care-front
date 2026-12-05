import type { BrowserContext, Page } from '@playwright/test';

import { createAccount, createPet } from './support/backend';
import type { Account, Pet } from './support/backend.types';
import { expect, test } from './support/fixtures';
import { open, signIn } from './support/session';
import { watchConsole } from './support/watch-console';

test('an owner invites a collaborator, who accepts and is later removed', async ({
    page,
    account,
    browser,
    consoleProblems,
}): Promise<void> => {
    const pet: Pet = await createPet(account, 'Luna');
    const guest: Account = await createAccount();

    await open(page, `/pets/${pet.id}/members`);
    await page.locator('#email').fill(guest.email);
    await page.getByRole('button', { name: 'Create invitation' }).click();

    const link: string = await page.getByLabel('Invitation link').inputValue();
    const guestContext: BrowserContext = await browser.newContext();

    watchConsole(guestContext, consoleProblems);
    await signIn(guestContext, guest);

    const guestPage: Page = await guestContext.newPage();

    await open(guestPage, new URL(link).pathname);
    await guestPage.getByRole('button', { name: 'Accept invitation' }).click();
    await expect(guestPage.getByText('You are now a collaborator.')).toBeVisible();
    await guestContext.close();

    await open(page, `/pets/${pet.id}/members`);

    const member = page.getByRole('listitem').filter({ hasText: guest.email });

    await member.getByRole('button', { name: 'Remove' }).click();
    await member.getByRole('button', { name: 'Confirm' }).click();
    await expect(member).toHaveCount(0);
});
