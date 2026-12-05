import { redirect } from '@tanstack/react-router';

import { getSession } from '@/features/identity/api/get-session';
import type { AccessSearch } from '@/features/identity/types/access-search.types';
import type { Session } from '@/features/identity/types/auth-result.types';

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
