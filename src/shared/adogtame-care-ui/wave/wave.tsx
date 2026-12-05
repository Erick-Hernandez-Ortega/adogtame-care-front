import type { ReactElement } from 'react';

import { cn } from '@/shared/lib/utils';

/** Props of `Wave`. */
export interface WaveProps {
    /** Extra classes, for example to change the height or fill. */
    className?: string;
}

/**
 * Decorative wave that opens a tinted area at the bottom of a page.
 *
 * @example
 * <Wave className="h-24" />
 */
export function Wave({ className }: WaveProps): ReactElement {
    return (
        <svg
            viewBox="0 0 1440 80"
            preserveAspectRatio="none"
            aria-hidden="true"
            className={cn('fill-brand-soft -mb-px block h-12 w-full sm:h-20', className)}
        >
            <path d="M0 48C240 0 480 0 720 32s480 40 720-8v56H0Z" />
        </svg>
    );
}
