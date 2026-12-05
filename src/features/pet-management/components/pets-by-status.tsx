import type { ReactElement } from 'react';

import { m } from '@/shared/i18n/paraglide/messages.js';

import type { PetSummary } from '../contracts/pet.contract';
import { NoPets } from './no-pets';
import { PetGrid } from './pet-grid';

interface PetsByStatusProps {
    active: PetSummary[];
    archived: PetSummary[];
    /** Whether a search left some out. */
    isSearching: boolean;
}

export function PetsByStatus(props: PetsByStatusProps): ReactElement {
    const { active, archived, isSearching }: PetsByStatusProps = props;

    if (isSearching && active.length === 0 && archived.length === 0) {
        return (
            <p
                role="status"
                className="bg-card text-muted-foreground rounded-2xl border p-8 text-center text-sm"
            >
                {m.pets_search_none()}
            </p>
        );
    }

    return (
        <>
            {/* A search that only finds archived pets does not mean there are none. */}
            {(!isSearching || active.length > 0) && (
                <section aria-labelledby="active-pets-title" className="flex flex-col gap-4">
                    <h2 id="active-pets-title" className="text-xl font-semibold">
                        {m.pets_active_title()}
                    </h2>
                    {active.length === 0 ? <NoPets /> : <PetGrid pets={active} />}
                </section>
            )}
            {archived.length > 0 && (
                <section aria-labelledby="archived-pets-title" className="flex flex-col gap-4">
                    <div className="flex flex-col gap-1">
                        <h2 id="archived-pets-title" className="text-xl font-semibold">
                            {m.pets_archived_title()}
                        </h2>
                        <p className="text-muted-foreground text-sm">
                            {m.pets_archived_description()}
                        </p>
                    </div>
                    <PetGrid pets={archived} />
                </section>
            )}
        </>
    );
}
