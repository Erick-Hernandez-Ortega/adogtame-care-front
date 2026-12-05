import type { ReactElement } from 'react';

import { m } from '@/shared/i18n/paraglide/messages.js';
import { cn } from '@/shared/lib/utils';
import { PawMark } from './paw-mark';

/** Props of `Logo`. */
export interface LogoProps {
    /** Extra classes for the container, for example to change the text color. */
    className?: string;
    /**
     * Extra classes for the paw, for example to change its color on dark surfaces.
     */
    markClassName?: string;
}

/**
 * Brand mark followed by the product name.
 *
 * @example
 * <Logo />
 */
export function Logo({ className, markClassName }: LogoProps): ReactElement {
    return (
        <span className={cn('font-heading flex items-center gap-2', className)}>
            <PawMark className={cn('text-primary size-9', markClassName)} />
            <span className="max-w-24 text-base leading-tight font-bold">{m.app_name()}</span>
        </span>
    );
}
