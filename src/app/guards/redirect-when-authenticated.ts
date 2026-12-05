import { redirect } from '@tanstack/react-router';

import { getSession, type Session } from '@/features/identity/api/get-session';
import type { AccessSearch } from '@/features/identity/model/to-return-path';

/** For pages that only make sense without a session, such as login. */
export async function redirectWhenAuthenticated({
    search,
}: {
    search: AccessSearch;
}): Promise<void> {
    const session: Session = await getSession();

    if (session.isAuthenticated) {
        const to: string = search.redirect ?? '/dashboard';

        throw redirect({ to });
    }
}
