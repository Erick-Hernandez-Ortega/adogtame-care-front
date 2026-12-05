import type { ReactElement } from 'react';

import { formatCivilDate } from '@/shared/date/format-civil-date';
import { m } from '@/shared/i18n/paraglide/messages.js';
import { getLocale } from '@/shared/i18n/paraglide/runtime.js';
import { cn } from '@/shared/lib/utils';

import type { PlottedPoint } from '../types/weight-chart.types';

/** The tooltip of a point, kept inside the plot near its ends. */
export function WeightReadout({ point }: { point: PlottedPoint }): ReactElement {
    return (
        <div
            aria-hidden="true"
            className={cn(
                'bg-card pointer-events-none absolute z-10 flex flex-col rounded-lg border px-2 py-1 whitespace-nowrap shadow-md',
                point.left < 30 && 'translate-x-0',
                point.left >= 30 && point.left <= 70 && '-translate-x-1/2',
                point.left > 70 && '-translate-x-full',
                // Below the point when there is no room above it.
                point.top < 40 ? 'mt-3' : '-mt-3 -translate-y-full',
            )}
            style={{ left: `${point.left}%`, top: `${point.top}%` }}
        >
            <span className="text-sm font-semibold">
                {m.health_weight_value({ weight: point.weight })}
            </span>
            <span className="text-muted-foreground text-xs">
                {formatCivilDate(point.date, getLocale())}
            </span>
        </div>
    );
}
