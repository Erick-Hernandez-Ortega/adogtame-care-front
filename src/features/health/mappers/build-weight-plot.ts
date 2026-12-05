import type { HealthRecord } from '../contracts/health-record.contract';
import type { AxisTick, PlottedPoint, WeightPlot, WeightPoint } from '../types/weight-chart.types';
import { buildAxis } from '../utils/build-axis';

function toDay(date: string): number {
    return Date.parse(`${date}T00:00:00Z`);
}

/** Weight records, listed newest first, as points from the oldest on. */
function readPoints(records: HealthRecord[]): WeightPoint[] {
    return records
        .flatMap(({ id, measuredDate, weightKg }: HealthRecord): WeightPoint[] =>
            measuredDate && weightKg ? [{ id, date: measuredDate, weight: weightKg }] : [],
        )
        .reverse()
        .sort((first: WeightPoint, second: WeightPoint): number =>
            first.date.localeCompare(second.date),
        );
}

/** Where each weight goes in a plot. Time runs to scale. Needs two weights. */
export function buildWeightPlot(records: HealthRecord[]): WeightPlot | null {
    const series: WeightPoint[] = readPoints(records);
    const first: WeightPoint | undefined = series[0];
    const last: WeightPoint | undefined = series.at(-1);

    if (series.length < 2 || first === undefined || last === undefined) {
        return null;
    }

    const weights: number[] = series.map((point: WeightPoint): number => Number(point.weight));
    const axis: number[] = buildAxis(Math.min(...weights), Math.max(...weights));
    const bottom: number = axis[0] ?? 0;
    const height: number = (axis.at(-1) ?? 1) - bottom;
    const span: number = toDay(last.date) - toDay(first.date);
    const place = (value: number): number => 100 - ((value - bottom) / height) * 100;

    return {
        ticks: axis.map((value: number): AxisTick => ({ value, top: place(value) })),
        points: series.map((point: WeightPoint, index: number): PlottedPoint => {
            // Weights of a single day are spread evenly.
            const along: number =
                span === 0
                    ? index / (series.length - 1)
                    : (toDay(point.date) - toDay(first.date)) / span;

            return { ...point, left: along * 100, top: place(Number(point.weight)) };
        }),
    };
}
