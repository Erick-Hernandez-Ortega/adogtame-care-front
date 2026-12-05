import { useHydrated } from '@tanstack/react-router';
import type { ChangeEvent, ReactElement } from 'react';

import { TextField } from '@/shared/adogtame-care-ui/text-field/text-field';
import { m } from '@/shared/i18n/paraglide/messages.js';

interface PetSearchFieldProps {
    value: string;
    onSearch: (search: string) => void;
}

export function PetSearchField({ value, onSearch }: PetSearchFieldProps): ReactElement {
    const isReady: boolean = useHydrated();

    return (
        <search className="max-w-md">
            <TextField
                name="pet-search"
                type="search"
                label={m.pets_search()}
                value={value}
                disabled={!isReady}
                autoComplete="off"
                onChange={(event: ChangeEvent<HTMLInputElement>): void =>
                    onSearch(event.target.value)
                }
            />
        </search>
    );
}
