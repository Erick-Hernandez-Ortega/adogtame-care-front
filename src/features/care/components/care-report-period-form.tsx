import type { ReactElement } from 'react';

import { Button } from '@/shared/adogtame-care-ui/button/button';
import { DateField } from '@/shared/adogtame-care-ui/date-field/date-field';
import { m } from '@/shared/i18n/paraglide/messages.js';

import type { CareReportPeriod } from '../contracts/care-inputs.contract';
import { useReportPeriod } from '../hooks/use-report-period';
import type { ReportPeriodState } from '../types/care-report.types';

interface CareReportPeriodFormProps {
    petId: string;
    period: CareReportPeriod;
    today: string;
}

export function CareReportPeriodForm(props: CareReportPeriodFormProps): ReactElement {
    const { petId, period, today }: CareReportPeriodFormProps = props;
    const form: ReportPeriodState = useReportPeriod(petId);

    return (
        <form method="get" noValidate onSubmit={form.handleSubmit} className="grid gap-3">
            <div className="grid gap-4 sm:grid-cols-2">
                <DateField
                    name="from"
                    label={m.care_filter_from()}
                    defaultValue={period.from}
                    maximumDate={today}
                    isClearable
                />
                <DateField
                    name="to"
                    label={m.care_filter_to()}
                    defaultValue={period.to}
                    maximumDate={today}
                    isClearable
                    error={form.rangeError}
                />
            </div>
            <p className="text-muted-foreground text-xs">{m.care_report_hint()}</p>
            <Button type="submit" size="sm" className="self-start justify-self-start">
                {m.care_filter_apply()}
            </Button>
        </form>
    );
}
