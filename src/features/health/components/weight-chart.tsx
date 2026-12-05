import type { ReactElement } from 'react';

import { Card } from '@/shared/adogtame-care-ui/card/card';
import { formatCivilDate } from '@/shared/date/format-civil-date';
import { m } from '@/shared/i18n/paraglide/messages.js';
import { getLocale } from '@/shared/i18n/paraglide/runtime.js';

import type { HealthRecord } from '../contracts/health-record.contract';
import { buildWeightPlot } from '../mappers/build-weight-plot';
import type { PlottedPoint, WeightPlot } from '../types/weight-chart.types';
import { WeightAxis } from './weight-axis';
import { WeightPlotArea } from './weight-plot-area';

/** How the weight of a pet evolved. The records below are its table. */
export function WeightChart({ records }: { records: HealthRecord[] }): ReactElement | null {
    const plot: WeightPlot | null = buildWeightPlot(records);
    const first: PlottedPoint | undefined = plot?.points[0];
    const last: PlottedPoint | undefined = plot?.points.at(-1);

    if (plot === null || first === undefined || last === undefined) {
        return null;
    }

    const firstDate: string = formatCivilDate(first.date, getLocale());
    const lastDate: string = formatCivilDate(last.date, getLocale());

    return (
        <Card>
            <Card.Content>
                <figure className="flex flex-col gap-4">
                    <figcaption className="flex flex-col">
                        <span className="text-base font-semibold">{m.weight_chart_title()}</span>
                        <span className="sr-only">
                            {m.weight_chart_summary({
                                first: first.weight,
                                firstDate,
                                last: last.weight,
                                lastDate,
                            })}
                        </span>
                    </figcaption>
                    <div className="flex h-44 gap-3 pt-3 pr-2">
                        <WeightAxis ticks={plot.ticks} />
                        <WeightPlotArea plot={plot} />
                    </div>
                    <div
                        aria-hidden="true"
                        className="text-muted-foreground flex justify-between gap-3 pl-13 text-xs"
                    >
                        <span>{firstDate}</span>
                        <span className="text-right">{lastDate}</span>
                    </div>
                </figure>
            </Card.Content>
        </Card>
    );
}
