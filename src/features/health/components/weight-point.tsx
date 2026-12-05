import type { ReactElement } from 'react';

import { formatCivilDate } from '@/shared/date/format-civil-date';
import { m } from '@/shared/i18n/paraglide/messages.js';
import { getLocale } from '@/shared/i18n/paraglide/runtime.js';
import { cn } from '@/shared/lib/utils';

import type { PlottedPoint } from '../types/weight-chart.types';

interface WeightPointProps {
    point: PlottedPoint;
    /** Whether its dot shows even when it is not being read. */
    isMarked: boolean;
    isActive: boolean;
    onActivate: () => void;
    onLeave: () => void;
}

export function WeightPoint(props: WeightPointProps): ReactElement {
    const { point, isActive }: WeightPointProps = props;
    const weight: string = m.health_weight_value({ weight: point.weight });

    return (
        <button
            type="button"
            aria-label={`${formatCivilDate(point.date, getLocale())}: ${weight}`}
            className="group absolute flex size-6 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full"
            style={{ left: `${point.left}%`, top: `${point.top}%` }}
            onFocus={props.onActivate}
            onBlur={props.onLeave}
            onClick={props.onActivate}
        >
            <span
                className={cn(
                    'bg-primary ring-card size-2 rounded-full ring-2',
                    isActive && 'size-3',
                    !props.isMarked && !isActive && 'opacity-0',
                )}
            />
        </button>
    );
}
