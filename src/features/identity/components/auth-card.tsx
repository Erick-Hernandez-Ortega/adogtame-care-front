import { Link } from '@tanstack/react-router';
import type { ReactElement, ReactNode } from 'react';

import { PawMark } from '@/shared/adogtame-care-ui/logo/paw-mark';
import { m } from '@/shared/i18n/paraglide/messages.js';

interface AuthCardProps {
    title: string;
    description: string;
    children: ReactNode;
}

/** Centered column shared by the pages that give access to an account. */
export function AuthCard({ title, description, children }: AuthCardProps): ReactElement {
    return (
        <div className="flex w-full max-w-sm flex-col gap-8">
            <Link
                to="/"
                className="font-heading mx-auto flex flex-col items-center gap-2 rounded-lg"
            >
                <PawMark className="text-primary size-16" />
                <span className="max-w-32 text-center text-xl leading-tight font-bold">
                    {m.app_name()}
                </span>
            </Link>
            <div className="flex flex-col gap-1 text-center">
                <h1 className="text-2xl font-bold">{title}</h1>
                <p className="text-muted-foreground text-base">{description}</p>
            </div>
            {children}
        </div>
    );
}
