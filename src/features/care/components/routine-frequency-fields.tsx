import { type ReactElement, useState } from 'react';

import { ChoiceGroup } from '@/shared/adogtame-care-ui/choice-group/choice-group';
import { TextField } from '@/shared/adogtame-care-ui/text-field/text-field';
import { m } from '@/shared/i18n/paraglide/messages.js';

import type { RoutineFrequency } from '../contracts/care-routine.contract';
import { getWeekdayOptions } from '../messages/get-care-labels';
import type { RoutineErrors } from '../types/care-form.types';

interface RoutineFrequencyFieldsProps {
    frequency: RoutineFrequency | undefined;
    errors: RoutineErrors;
}

export function RoutineFrequencyFields(props: RoutineFrequencyFieldsProps): ReactElement {
    const { frequency, errors }: RoutineFrequencyFieldsProps = props;
    const [period, setPeriod] = useState<string>(frequency?.period ?? 'DAILY');

    return (
        <>
            <ChoiceGroup
                legend={m.care_field_period()}
                name="period"
                defaultValue={period}
                onValueChange={setPeriod}
                options={[
                    { value: 'DAILY', label: m.care_daily() },
                    { value: 'WEEKLY', label: m.care_weekly() },
                ]}
            />
            <TextField
                name="timesPerPeriod"
                type="number"
                min={1}
                max={1000}
                label={period === 'DAILY' ? m.care_field_per_day() : m.care_field_per_week()}
                defaultValue={frequency?.timesPerPeriod ?? 1}
                error={errors.timesPerPeriod}
            />
            {period === 'WEEKLY' && (
                <ChoiceGroup
                    legend={m.optional_field({ label: m.care_field_weekdays() })}
                    name="weekdays"
                    isMultiple={true}
                    defaultValues={frequency?.weekdays ?? []}
                    options={getWeekdayOptions()}
                />
            )}
            <TextField
                name="suggestedTimes"
                label={m.optional_field({ label: m.care_field_times() })}
                placeholder="08:00, 20:00"
                defaultValue={frequency?.suggestedTimes.join(', ')}
                error={errors.suggestedTimes}
            />
        </>
    );
}
