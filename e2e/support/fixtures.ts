import { test as base, expect, type PlaywrightTestArgs } from '@playwright/test';

import { createAccount } from './backend';
import type { Account } from './backend.types';
import { signIn } from './session';
import { watchConsole } from './watch-console';

interface Fixtures {
    /** A new account, already signed in. */
    account: Account;
    /** Console errors of the test. Any of them fails it. */
    consoleProblems: string[];
}

export const test: ReturnType<typeof base.extend<Fixtures>> = base.extend<Fixtures>({
    account: async (
        { context }: PlaywrightTestArgs,
        use: (account: Account) => Promise<void>,
    ): Promise<void> => {
        const account: Account = await createAccount();

        await signIn(context, account);
        await use(account);
    },
    consoleProblems: [
        async (
            { context }: PlaywrightTestArgs,
            use: (problems: string[]) => Promise<void>,
        ): Promise<void> => {
            const problems: string[] = [];

            watchConsole(context, problems);
            await use(problems);
            expect(problems, 'console errors').toEqual([]);
        },
        { auto: true },
    ],
});

export { expect };
