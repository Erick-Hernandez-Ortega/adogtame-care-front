import { useNavigate } from '@tanstack/react-router';
import { type FormEvent, useState } from 'react';

import { focusFirstInvalidField, readFormValues } from '@/shared/form/form-elements';

import { parseReportSearch } from '../mappers/parse-report-search';
import type { ReportPeriodState } from '../types/care-report.types';
import { validateReportRange } from '../validations/validate-report-range';

/** The period lives in the address, so a report can be reloaded or shared. */
export function useReportPeriod(petId: string): ReportPeriodState {
    const navigate: ReturnType<typeof useNavigate> = useNavigate();
    const [rangeError, setRangeError] = useState<string | undefined>(undefined);

    async function handleSubmit(event: FormEvent<HTMLFormElement>): Promise<void> {
        event.preventDefault();

        const form: HTMLFormElement = event.currentTarget;
        const raw: Record<string, string> = readFormValues(form);
        const error: string | undefined = validateReportRange(raw.from ?? '', raw.to ?? '');

        setRangeError(error);

        if (error !== undefined) {
            focusFirstInvalidField(form, { to: error });

            return;
        }

        await navigate({
            to: '/pets/$petId/care/report',
            params: { petId },
            search: parseReportSearch(raw),
        });
    }

    return { rangeError, handleSubmit };
}
