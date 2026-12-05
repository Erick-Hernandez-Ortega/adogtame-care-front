import type { ReactElement } from 'react';

import type { AxisTick, PlottedPoint, WeightPlot } from '../types/weight-chart.types';

/** Gridlines and the line, stretched to whatever size the plot has. */
export function WeightLine({ plot }: { plot: WeightPlot }): ReactElement {
    const path: string = plot.points
        .map((point: PlottedPoint): string => `${point.left},${point.top}`)
        .join(' ');

    return (
        <>
            {plot.ticks.map(
                (tick: AxisTick): ReactElement => (
                    <div
                        key={tick.value}
                        className="absolute inset-x-0 border-t"
                        style={{ top: `${tick.top}%` }}
                    />
                ),
            )}
            <svg
                aria-hidden="true"
                className="absolute inset-0 size-full overflow-visible"
                viewBox="0 0 100 100"
                preserveAspectRatio="none"
            >
                <polyline
                    points={path}
                    fill="none"
                    strokeWidth={2}
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    vectorEffect="non-scaling-stroke"
                    className="stroke-primary"
                />
            </svg>
        </>
    );
}
