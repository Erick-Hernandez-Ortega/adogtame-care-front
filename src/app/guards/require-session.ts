import { redirect } from '@tanstack/react-router';

import { getSession, type Session } from '@/features/identity/api/get-session';

/** For pages that need an account. The backend still verifies every request. */
export async function requireSession(): Promise<void> {
    const session: Session = await getSession();

    if (!session.isAuthenticated) {
        throw redirect({ to: '/login' });
    }
}
