import type { ReactElement, ReactNode } from 'react';

import { m } from '@/shared/i18n/paraglide/messages.js';

import { AllCareNav } from './all-care-nav';

/** Heading and tabs of the care of every pet. */
export function CareFrame({ children }: { children: ReactNode }): ReactElement {
    return (
        <div className="flex max-w-2xl flex-col gap-6">
            <div className="flex flex-col gap-1">
                <h1 className="text-[2rem] leading-tight font-bold">{m.navigation_care()}</h1>
                <p className="text-muted-foreground text-base">{m.care_all_description()}</p>
            </div>
            <AllCareNav />
            {children}
        </div>
    );
}
