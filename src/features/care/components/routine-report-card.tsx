import type { ReactElement } from 'react';

import { Card } from '@/shared/adogtame-care-ui/card/card';
import { m } from '@/shared/i18n/paraglide/messages.js';
import { cn } from '@/shared/lib/utils';

import { describeFrequency } from '../messages/get-care-labels';
import type { RoutineReport } from '../types/care-report.types';
import { RecentDays } from './recent-days';
import { ReportWeeks } from './report-weeks';

export function RoutineReportCard({ report }: { report: RoutineReport }): ReactElement {
    const { routine, totals, days, weeks }: RoutineReport = report;
    const isEmpty: boolean = totals.expected === 0 && totals.completed === 0;

    return (
        <Card>
            <Card.Content className="flex flex-col gap-3">
                <div className="flex flex-col">
                    <h3 className="text-base font-semibold break-words">{routine.title}</h3>
                    <p className="text-muted-foreground text-xs">
                        {describeFrequency(routine.frequency)}
                    </p>
                </div>
                {isEmpty ? (
                    <p className="text-muted-foreground text-sm">{m.care_report_nothing()}</p>
                ) : (
                    <>
                        <p className="flex flex-wrap gap-2 text-sm">
                            <span className="bg-success-soft rounded-full px-2 py-0.5">
                                {m.care_report_totals({
                                    completed: totals.completed,
                                    expected: totals.expected,
                                })}
                            </span>
                            <span
                                className={cn(
                                    'rounded-full px-2 py-0.5',
                                    totals.missed > 0 ? 'bg-highlight-soft' : 'bg-muted',
                                )}
                            >
                                {m.care_report_missed({ missed: totals.missed })}
                            </span>
                        </p>
                        {days.length > 0 && <RecentDays days={days} label={m.care_report_days()} />}
                        {weeks.length > 0 && <ReportWeeks weeks={weeks} />}
                    </>
                )}
            </Card.Content>
        </Card>
    );
}
