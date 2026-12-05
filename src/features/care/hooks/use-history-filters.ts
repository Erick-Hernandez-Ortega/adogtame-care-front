import { useNavigate } from '@tanstack/react-router';
import { type FormEvent, useState } from 'react';

import { focusFirstInvalidField, readFormValues } from '@/shared/form/form-elements';

import { parseHistorySearch } from '../mappers/parse-history-search';
import type { HistoryFiltersState } from '../types/history-filters.types';
import { validateHistoryRange } from '../validations/validate-history-range';

/** The filters live in the address, so a filtered history can be reloaded or shared. */
export function useHistoryFilters(petId: string): HistoryFiltersState {
    const navigate: ReturnType<typeof useNavigate> = useNavigate();
    const [rangeError, setRangeError] = useState<string | undefined>(undefined);

    async function handleSubmit(event: FormEvent<HTMLFormElement>): Promise<void> {
        event.preventDefault();

        const form: HTMLFormElement = event.currentTarget;
        const raw: Record<string, string> = readFormValues(form);
        const error: string | undefined = validateHistoryRange(raw.from ?? '', raw.to ?? '');

        setRangeError(error);

        if (error !== undefined) {
            focusFirstInvalidField(form, { to: error });

            return;
        }

        await navigate({
            to: '/pets/$petId/care/history',
            params: { petId },
            search: parseHistorySearch(raw),
        });
    }

    return { rangeError, handleSubmit };
}
