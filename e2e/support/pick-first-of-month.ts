import type { Page } from '@playwright/test';

/**
 * Chooses in a `DateField` a day that is never in the future: the first of this
 * month, or of a number of months before.
 */
export async function pickFirstOfMonth(
    page: Page,
    label: string,
    monthsBack: number = 0,
): Promise<void> {
    await page.getByRole('button', { name: new RegExp(`^${label}`) }).click();

    for (let month: number = 0; month < monthsBack; month += 1) {
        await page.getByRole('button', { name: 'Go to the Previous Month' }).click();
    }

    await page
        .getByRole('gridcell')
        .getByRole('button', { name: /\b1st,/ })
        .first()
        .click();
}
