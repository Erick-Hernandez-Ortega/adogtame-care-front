import { type MouseEvent, type PointerEvent, useState } from 'react';

import type { ActivePoint, PlottedPoint } from '../types/weight-chart.types';

/** The point being read. The pointer only has to be closest to it, across the plot. */
export function useActivePoint(points: PlottedPoint[]): ActivePoint {
    const [activeIndex, setActiveIndex] = useState<number | null>(null);

    function followPointer(event: MouseEvent<HTMLElement>): void {
        const box: DOMRect = event.currentTarget.getBoundingClientRect();
        const along: number = ((event.clientX - box.left) / box.width) * 100;
        const distances: number[] = points.map((point): number => Math.abs(point.left - along));

        setActiveIndex(distances.indexOf(Math.min(...distances)));
    }

    /**
     * A tap moves the focus away from the previous point after the finger lifts,
     * which clears the reading: it is taken again. Keyboard clicks have no place.
     */
    function followTap(event: MouseEvent<HTMLElement>): void {
        if (event.detail > 0) {
            followPointer(event);
        }
    }

    function leavePlot(event: PointerEvent<HTMLElement>): void {
        // A finger "leaves" as soon as it lifts: what it tapped stays readable.
        if (event.pointerType !== 'touch') {
            setActiveIndex(null);
        }
    }

    return { activeIndex, setActiveIndex, followPointer, followTap, leavePlot };
}
