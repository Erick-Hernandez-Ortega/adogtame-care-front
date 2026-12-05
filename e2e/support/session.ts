import type { BrowserContext, Page } from '@playwright/test';

import type { Account } from './backend.types';
import { APP_URL } from './urls.constants';

/** The session cookie the application sets, without going through the login form. */
export async function signIn(context: BrowserContext, account: Account): Promise<void> {
    await context.addCookies([
        {
            name: 'adogtame_session',
            value: account.token,
            url: APP_URL,
            httpOnly: true,
            sameSite: 'Lax',
        },
    ]);
}

/** Pages are rendered on the server: wait until the browser has taken over. */
export async function open(page: Page, path: string): Promise<void> {
    await page.goto(path);
    await page.waitForLoadState('networkidle');
}
