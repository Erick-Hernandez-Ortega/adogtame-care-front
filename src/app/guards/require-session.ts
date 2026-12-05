import { redirect } from '@tanstack/react-router';

import { keepCacheOfAccount } from '@/app/guards/keep-cache-of-account';
import type { RouterAppContext } from '@/app/types/router.types';
import { getSession } from '@/features/identity/api/get-session';
import { toAccessSearch } from '@/features/identity/mappers/to-return-path';
import type { AccessSearch } from '@/features/identity/types/access-search.types';
import type { Session } from '@/features/identity/types/auth-result.types';

interface GuardedLocation {
    context: RouterAppContext;
    location: { pathname: string };
}

/** For pages that need an account. The backend still verifies every request. */
export async function requireSession({ context, location }: GuardedLocation): Promise<void> {
    const session: Session = await getSession();

    if (!session.isAuthenticated) {
        // The dashboard is already where logging in leads.
        const search: AccessSearch = toAccessSearch(
            location.pathname === '/dashboard' ? undefined : location.pathname,
        );

        throw redirect({ to: '/login', search });
    }

    keepCacheOfAccount(context.queryClient, session.accountId);
}
