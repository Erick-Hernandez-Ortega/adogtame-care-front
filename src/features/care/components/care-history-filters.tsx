import { Link } from '@tanstack/react-router';
import type { ReactElement } from 'react';

import { Button } from '@/shared/adogtame-care-ui/button/button';
import type { Choice } from '@/shared/adogtame-care-ui/choice-group/choice.types';
import { ChoiceGroup } from '@/shared/adogtame-care-ui/choice-group/choice-group';
import { DateField } from '@/shared/adogtame-care-ui/date-field/date-field';
import { m } from '@/shared/i18n/paraglide/messages.js';

import type { CareHistoryFilters as Filters } from '../contracts/care-inputs.contract';
import type { CareRoutine } from '../contracts/care-routine.contract';
import { useHistoryFilters } from '../hooks/use-history-filters';
import type { HistoryFiltersState } from '../types/history-filters.types';

interface CareHistoryFiltersProps {
    petId: string;
    filters: Filters;
    routines: CareRoutine[];
    isFiltered: boolean;
}

export function CareHistoryFilters(props: CareHistoryFiltersProps): ReactElement {
    const { petId, filters, routines, isFiltered }: CareHistoryFiltersProps = props;
    const form: HistoryFiltersState = useHistoryFilters(petId);
    const options: Choice[] = [
        { value: 'all', label: m.care_filter_all_routines() },
        ...routines.map(
            (routine: CareRoutine): Choice => ({
                value: routine.id,
                label: routine.title,
            }),
        ),
    ];

    return (
        <details open={isFiltered}>
            <summary className="text-primary cursor-pointer text-sm font-medium">
                {m.care_filter_title()}
            </summary>
            <form method="get" noValidate onSubmit={form.handleSubmit} className="mt-4 grid gap-4">
                <ChoiceGroup
                    legend={m.care_filter_routine()}
                    name="routineId"
                    options={options}
                    defaultValue={filters.routineId ?? 'all'}
                />
                <div className="grid gap-4 sm:grid-cols-2">
                    <DateField
                        name="from"
                        label={m.care_filter_from()}
                        defaultValue={filters.from}
                        isClearable
                    />
                    <DateField
                        name="to"
                        label={m.care_filter_to()}
                        defaultValue={filters.to}
                        isClearable
                        error={form.rangeError}
                    />
                </div>
                <p className="text-muted-foreground text-xs">{m.care_filter_hint()}</p>
                <div className="flex flex-wrap items-center gap-4">
                    <Button type="submit" size="sm">
                        {m.care_filter_apply()}
                    </Button>
                    {isFiltered && (
                        <Link
                            to="/pets/$petId/care/history"
                            params={{ petId }}
                            className="text-primary text-sm font-medium"
                        >
                            {m.care_filter_clear()}
                        </Link>
                    )}
                </div>
            </form>
        </details>
    );
}
