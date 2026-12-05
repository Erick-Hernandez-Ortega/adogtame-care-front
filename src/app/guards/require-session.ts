import { redirect } from '@tanstack/react-router';

import { getSession, type Session } from '@/features/identity/api/get-session';
import { type AccessSearch, toAccessSearch } from '@/features/identity/model/to-return-path';

interface GuardedLocation {
    location: { pathname: string };
}

/** For pages that need an account. The backend still verifies every request. */
export async function requireSession({ location }: GuardedLocation): Promise<void> {
    const session: Session = await getSession();

    if (!session.isAuthenticated) {
        // The dashboard is already where logging in leads.
        const search: AccessSearch = toAccessSearch(
            location.pathname === '/dashboard' ? undefined : location.pathname,
        );

        throw redirect({ to: '/login', search });
    }
}
