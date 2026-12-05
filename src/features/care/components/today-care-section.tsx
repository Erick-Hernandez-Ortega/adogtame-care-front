import { Link } from '@tanstack/react-router';
import type { ReactElement } from 'react';

import { LoadError } from '@/shared/adogtame-care-ui/load-error/load-error';
import type { ApiResult } from '@/shared/api/types/api-result.types';
import { m } from '@/shared/i18n/paraglide/messages.js';

import type { CarePet, TodayCare } from '../types/care-view.types';
import { RoutineCheckList } from './routine-check-list';

interface TodayCareSectionProps {
    care: ApiResult<TodayCare>;
    pets: CarePet[];
}

/** Care still to do across the pets of the account. */
export function TodayCareSection({ care, pets }: TodayCareSectionProps): ReactElement {
    return (
        <section aria-labelledby="today-care-title" className="flex max-w-2xl flex-col gap-4">
            <div className="flex flex-wrap items-baseline justify-between gap-2">
                <h2 id="today-care-title" className="text-xl font-semibold">
                    {m.care_pending_title()}
                </h2>
                <Link to="/care" className="text-primary text-sm font-medium">
                    {m.care_see_all()}
                </Link>
            </div>
            {!care.isSuccessful && <LoadError errorCode={care.errorCode} />}
            {care.isSuccessful && care.data.pending.length === 0 && (
                <p className="bg-card text-muted-foreground rounded-2xl border p-8 text-center text-sm">
                    {care.data.hasRoutines ? m.care_pending_none() : m.care_pending_no_routines()}
                </p>
            )}
            {care.isSuccessful && care.data.pending.length > 0 && (
                <RoutineCheckList items={care.data.pending} pets={pets} />
            )}
        </section>
    );
}
