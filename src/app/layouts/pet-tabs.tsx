import { Link } from '@tanstack/react-router';
import type { ReactElement } from 'react';

import { getPetTabs } from '@/app/layouts/pet-navigation';
import type { PetTab } from '@/app/types/navigation.types';
import { m } from '@/shared/i18n/paraglide/messages.js';

export function PetTabs({ petId }: { petId: string }): ReactElement {
    return (
        <nav
            aria-label={m.pet_sections()}
            className="flex [scrollbar-width:none] gap-1 overflow-x-auto overflow-y-hidden border-b"
        >
            {getPetTabs().map(
                (tab: PetTab): ReactElement => (
                    <Link
                        key={tab.to}
                        to={tab.to}
                        params={{ petId }}
                        activeOptions={{ exact: tab.to === '/pets/$petId' }}
                        className="text-muted-foreground border-b-2 border-transparent px-2.5 py-2 text-sm font-medium whitespace-nowrap sm:px-4"
                        activeProps={{ className: 'border-primary! text-primary!' }}
                    >
                        {tab.label}
                    </Link>
                ),
            )}
        </nav>
    );
}
