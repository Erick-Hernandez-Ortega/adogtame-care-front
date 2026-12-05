import { type QueryClient, useQueryClient } from '@tanstack/react-query';
import { useRouter } from '@tanstack/react-router';
import { useState } from 'react';

import { logOut } from '../api/log-out';
import type { LogOut } from '../types/log-out.types';

export function useLogOut(): LogOut {
    const router: ReturnType<typeof useRouter> = useRouter();
    const queryClient: QueryClient = useQueryClient();
    const [isLoggingOut, setIsLoggingOut] = useState<boolean>(false);

    async function handleLogOut(): Promise<void> {
        setIsLoggingOut(true);

        try {
            await logOut();
            queryClient.clear();
            router.clearCache();
            await router.invalidate();
        } finally {
            setIsLoggingOut(false);
        }
    }

    return { isLoggingOut, handleLogOut };
}
