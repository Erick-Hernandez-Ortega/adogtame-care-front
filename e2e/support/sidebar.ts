import type { Page } from '@playwright/test';

/** Moves to a section through the sidebar, without loading the page again. */
export async function goToSection(page: Page, name: string): Promise<void> {
    await page.getByRole('navigation', { name: 'Main' }).getByRole('link', { name }).click();
}
