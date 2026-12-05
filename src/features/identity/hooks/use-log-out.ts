import { useRouter } from '@tanstack/react-router';
import { useState } from 'react';

import { logOut } from '../api/log-out';
import type { LogOut } from '../types/log-out.types';

export function useLogOut(): LogOut {
    const router: ReturnType<typeof useRouter> = useRouter();
    const [isLoggingOut, setIsLoggingOut] = useState<boolean>(false);

    async function handleLogOut(): Promise<void> {
        setIsLoggingOut(true);

        try {
            await logOut();
            router.clearCache();
            await router.invalidate();
        } finally {
            setIsLoggingOut(false);
        }
    }

    return { isLoggingOut, handleLogOut };
}
