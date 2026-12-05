import { Loader2 } from 'lucide-react';
import type { ReactElement } from 'react';

import { m } from '@/shared/i18n/paraglide/messages.js';

/**
 * Centered spinner for pending views, with a translated label for screen readers.
 * It takes no props.
 *
 * @example
 * <Loader />
 */
export function Loader(): ReactElement {
    return (
        <output className="flex h-full items-center justify-center pt-8">
            <Loader2 aria-hidden="true" className="animate-spin" />
            <span className="sr-only">{m.loading()}</span>
        </output>
    );
}
