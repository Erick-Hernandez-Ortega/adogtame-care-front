import type { MouseEvent, PointerEvent } from 'react';

export interface WeightPoint {
    id: string;
    /** `YYYY-MM-DD`. */
    date: string;
    /** As stored, to show it exactly. */
    weight: string;
}

export interface PlottedPoint extends WeightPoint {
    /** Position in the plot, as percentages from its left and top. */
    left: number;
    top: number;
}

export interface AxisTick {
    value: number;
    top: number;
}

export interface WeightPlot {
    points: PlottedPoint[];
    ticks: AxisTick[];
}

export interface ActivePoint {
    activeIndex: number | null;
    setActiveIndex: (index: number | null) => void;
    followPointer: (event: MouseEvent<HTMLElement>) => void;
    followTap: (event: MouseEvent<HTMLElement>) => void;
    leavePlot: (event: PointerEvent<HTMLElement>) => void;
}
