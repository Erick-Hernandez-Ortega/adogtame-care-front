import { Link } from '@tanstack/react-router';
import type { ReactElement } from 'react';

import type { NamedPet } from '@/shared/api/types/pet-group.types';
import { m } from '@/shared/i18n/paraglide/messages.js';

/** Where to narrow the history down: filters work on one pet at a time. */
export function AllCareHistoryLinks({ pets }: { pets: NamedPet[] }): ReactElement {
    return (
        <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1 text-sm">
            <p className="text-muted-foreground">{m.care_all_history_hint()}</p>
            {pets.map(
                (pet: NamedPet): ReactElement => (
                    <Link
                        key={pet.id}
                        to="/pets/$petId/care/history"
                        params={{ petId: pet.id }}
                        className="text-primary font-medium"
                    >
                        {pet.name}
                    </Link>
                ),
            )}
        </div>
    );
}
