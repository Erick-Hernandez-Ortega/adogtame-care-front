import type { ReactElement } from 'react';

import { m } from '@/shared/i18n/paraglide/messages.js';

export interface Detail {
    label: string;
    /** Empty values are shown as not provided. */
    value: string | null | undefined;
}

/** Props of `DetailList`. */
export interface DetailListProps {
    /** Pairs to show. Labels must be unique. */
    items: Detail[];
}

/**
 * Read only labelled values.
 *
 * @example
 * <DetailList items={[{ label: m.pet_field_color(), value: pet.color }]} />
 */
export function DetailList({ items }: DetailListProps): ReactElement {
    return (
        <dl className="grid gap-x-6 gap-y-4 sm:grid-cols-2">
            {items.map(
                (item: Detail): ReactElement => (
                    <div key={item.label} className="min-w-0">
                        <dt className="text-muted-foreground text-xs">{item.label}</dt>
                        <dd className="text-sm font-medium break-words whitespace-pre-line">
                            {item.value || m.not_provided()}
                        </dd>
                    </div>
                ),
            )}
        </dl>
    );
}
