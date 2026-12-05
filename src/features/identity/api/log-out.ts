import { createServerFn } from '@tanstack/react-start';

import { endSession } from '@/shared/session/session.server';

// The backend has no logout endpoint: forgetting the token ends the session.
export const logOut = createServerFn({ method: 'POST' }).handler((): void => {
    endSession();
});
