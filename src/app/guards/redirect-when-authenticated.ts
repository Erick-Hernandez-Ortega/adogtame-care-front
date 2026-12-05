import { redirect } from '@tanstack/react-router';

import { getSession, type Session } from '@/features/identity/api/get-session';

/** For pages that only make sense without a session, such as login. */
export async function redirectWhenAuthenticated(): Promise<void> {
    const session: Session = await getSession();

    if (session.isAuthenticated) {
        throw redirect({ to: '/dashboard' });
    }
}
