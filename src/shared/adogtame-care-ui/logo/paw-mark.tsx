import type { ReactElement } from 'react';

/** Props of `PawMark`. */
export interface PawMarkProps {
    /** Classes that size and color the mark. It inherits `currentColor`. */
    className?: string;
}

/**
 * Brand paw with a heart. Decorative: hidden from assistive technology.
 *
 * @example
 * <PawMark className="text-primary size-10" />
 */
export function PawMark({ className }: PawMarkProps): ReactElement {
    return (
        <svg viewBox="0 0 64 64" fill="currentColor" aria-hidden="true" className={className}>
            <ellipse cx="9" cy="28" rx="6.5" ry="8.5" transform="rotate(-22 9 28)" />
            <ellipse cx="22" cy="13" rx="7" ry="9.5" transform="rotate(-8 22 13)" />
            <ellipse cx="42" cy="13" rx="7" ry="9.5" transform="rotate(8 42 13)" />
            <ellipse cx="55" cy="28" rx="6.5" ry="8.5" transform="rotate(22 55 28)" />
            <path d="M32 27c11 0 20 12 20 22 0 7-5 11-11 11-4 0-6-2-9-2s-5 2-9 2c-6 0-11-4-11-11 0-10 9-22 20-22Z" />
            <path
                fill="#fff"
                d="M32 53c-6-4-10-7-10-11.5a5.2 5.2 0 0 1 10-2 5.2 5.2 0 0 1 10 2c0 4.5-4 7.5-10 11.5Z"
            />
        </svg>
    );
}
