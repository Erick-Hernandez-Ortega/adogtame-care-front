import { describe, expect, it } from 'vitest';

import type { HealthRecord } from '../contracts/health-record.contract';
import type { WeightPlot } from '../types/weight-chart.types';
import { buildAxis } from '../utils/build-axis';
import { buildWeightPlot } from './build-weight-plot';

function record(id: string, measuredDate: string, weightKg: string): HealthRecord {
    return { id, measuredDate, weightKg };
}

describe('buildWeightPlot', (): void => {
    it('runs from the oldest weight to the newest, with time to scale', (): void => {
        const plot: WeightPlot | null = buildWeightPlot([
            record('c', '2026-01-11', '12'),
            record('b', '2026-01-02', '11'),
            record('a', '2026-01-01', '10'),
        ]);

        expect(plot?.points.map((point): [string, number] => [point.id, point.left])).toEqual([
            ['a', 0],
            ['b', 10],
            ['c', 100],
        ]);
        expect(plot?.points[0]?.top).toBeGreaterThan(plot?.points[2]?.top ?? 100);
    });

    it('needs two weights', (): void => {
        expect(buildWeightPlot([record('a', '2026-01-01', '10')])).toBeNull();
    });
});

describe('buildAxis', (): void => {
    it('encloses the weights between round values', (): void => {
        expect(buildAxis(10, 12)).toEqual([9, 10, 11, 12, 13]);
        expect(buildAxis(4.1, 4.3)).toEqual([4, 4.1, 4.2, 4.3, 4.4]);
    });

    it('leaves room around a flat series and never goes below zero', (): void => {
        const flat: number[] = buildAxis(20, 20);

        expect(flat[0]).toBeLessThan(20);
        expect(flat.at(-1)).toBeGreaterThan(20);
        expect(buildAxis(0.1, 80)[0]).toBe(0);
    });
});
