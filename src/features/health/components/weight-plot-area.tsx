import type { ReactElement } from 'react';

import { m } from '@/shared/i18n/paraglide/messages.js';

import { MARKED_POINTS_LIMIT } from '../constants/chart.constants';
import { useActivePoint } from '../hooks/use-active-point';
import type { ActivePoint, PlottedPoint, WeightPlot } from '../types/weight-chart.types';
import { WeightLine } from './weight-line';
import { WeightPoint } from './weight-point';
import { WeightReadout } from './weight-readout';

export function WeightPlotArea({ plot }: { plot: WeightPlot }): ReactElement {
    const reading: ActivePoint = useActivePoint(plot.points);
    const { activeIndex, setActiveIndex }: ActivePoint = reading;
    const active: PlottedPoint | undefined =
        activeIndex === null ? undefined : plot.points[activeIndex];
    const latest: PlottedPoint | undefined = plot.points.at(-1);
    const isSparse: boolean = plot.points.length <= MARKED_POINTS_LIMIT;

    return (
        // biome-ignore lint/a11y/useKeyWithClickEvents: keyboards read the points, which are buttons.
        // biome-ignore lint/a11y/noStaticElementInteractions: the plot only widens the target of its buttons.
        <div
            className="relative h-full flex-1 touch-pan-y"
            onPointerMove={reading.followPointer}
            onPointerDown={reading.followPointer}
            onPointerLeave={reading.leavePlot}
            onClick={reading.followTap}
        >
            <WeightLine plot={plot} />
            {active && (
                <div
                    className="border-muted-foreground/40 absolute inset-y-0 border-l"
                    style={{ left: `${active.left}%` }}
                />
            )}
            {plot.points.map(
                (point: PlottedPoint, index: number): ReactElement => (
                    <WeightPoint
                        key={point.id}
                        point={point}
                        isMarked={isSparse || point === latest}
                        isActive={index === activeIndex}
                        onActivate={(): void => setActiveIndex(index)}
                        onLeave={(): void => setActiveIndex(null)}
                    />
                ),
            )}
            {/* The latest weight is the one worth reading without asking. */}
            {latest && !active && (
                <span
                    aria-hidden="true"
                    className="absolute right-0 -mt-3 -translate-y-full text-sm font-semibold whitespace-nowrap"
                    style={{ top: `${latest.top}%` }}
                >
                    {m.health_weight_value({ weight: latest.weight })}
                </span>
            )}
            {active && <WeightReadout point={active} />}
        </div>
    );
}
