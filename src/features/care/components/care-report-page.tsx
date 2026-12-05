import type { ReactElement } from 'react';

import { LoadError } from '@/shared/adogtame-care-ui/load-error/load-error';
import { m } from '@/shared/i18n/paraglide/messages.js';

import type { CareReportData, RoutineReport } from '../types/care-report.types';
import { CareReportPeriodForm } from './care-report-period-form';
import { CareSectionNav } from './care-section-nav';
import { RoutineReportCard } from './routine-report-card';

interface CareReportPageProps {
    petId: string;
    data: CareReportData;
}

export function CareReportPage({ petId, data }: CareReportPageProps): ReactElement {
    const { period, today, routines }: CareReportData = data;

    return (
        <section aria-labelledby="report-title" className="flex max-w-2xl flex-col gap-4">
            <CareSectionNav petId={petId} />
            <h2 id="report-title" className="text-xl font-semibold">
                {m.care_report_title()}
            </h2>
            {/* A new period means new fields: the date pickers keep their own value. */}
            <CareReportPeriodForm
                key={`${period.from}-${period.to}`}
                petId={petId}
                period={period}
                today={today}
            />
            <p className="text-muted-foreground text-xs">
                {m.care_report_note()}
                {period.to >= today && ` ${m.care_report_today()}`}
            </p>
            {!routines.isSuccessful && <LoadError errorCode={routines.errorCode} />}
            {routines.isSuccessful && routines.data.length === 0 && (
                <p className="bg-card text-muted-foreground rounded-2xl border p-8 text-center text-sm">
                    {m.care_empty()}
                </p>
            )}
            {routines.isSuccessful &&
                routines.data.map(
                    (report: RoutineReport): ReactElement => (
                        <RoutineReportCard key={report.routine.id} report={report} />
                    ),
                )}
        </section>
    );
}
