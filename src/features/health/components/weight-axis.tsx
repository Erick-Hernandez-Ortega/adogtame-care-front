import type { ReactElement } from 'react';

import { getLocale } from '@/shared/i18n/paraglide/runtime.js';

import type { AxisTick } from '../types/weight-chart.types';

/** The weights of the gridlines. */
export function WeightAxis({ ticks }: { ticks: AxisTick[] }): ReactElement {
    const format: Intl.NumberFormat = new Intl.NumberFormat(getLocale());

    return (
        <div aria-hidden="true" className="text-muted-foreground relative w-10 shrink-0 text-xs">
            {ticks.map(
                (tick: AxisTick): ReactElement => (
                    <span
                        key={tick.value}
                        className="absolute right-0 -translate-y-1/2 tabular-nums"
                        style={{ top: `${tick.top}%` }}
                    >
                        {format.format(tick.value)}
                    </span>
                ),
            )}
        </div>
    );
}
