import type { LucideIcon } from 'lucide-react';
import type { ReactElement } from 'react';

import { m } from '@/shared/i18n/paraglide/messages.js';
import { cn } from '@/shared/lib/utils';

import type { StatTileTone } from './stat-tile.types';

/** Props of `StatTile`. */
export interface StatTileProps {
    /** What is counted. */
    label: string;
    /** The count, or `null` when it could not be loaded. */
    value: number | null;
    icon: LucideIcon;
    /** Tint of the tile and its icon. */
    tone: StatTileTone;
}

const TONE_CLASSES: Record<StatTileTone, { tile: string; icon: string }> = {
    brand: { tile: 'bg-brand-soft', icon: 'text-brand' },
    highlight: { tile: 'bg-highlight-soft', icon: 'text-highlight' },
    success: { tile: 'bg-success-soft', icon: 'text-success' },
};

/**
 * A single number that summarizes something.
 *
 * @example
 * <StatTile label={m.summary_pets()} value={2} icon={PawPrint} tone="brand" />
 */
export function StatTile({ label, value, icon: Icon, tone }: StatTileProps): ReactElement {
    return (
        <div
            className={cn(
                'flex h-full flex-col items-center gap-1 rounded-2xl p-4 text-center',
                TONE_CLASSES[tone].tile,
            )}
        >
            <Icon aria-hidden="true" className={cn('size-6', TONE_CLASSES[tone].icon)} />
            <p className="text-2xl font-bold">
                {value ?? (
                    <>
                        <span aria-hidden="true">—</span>
                        <span className="sr-only">{m.summary_unavailable()}</span>
                    </>
                )}
            </p>
            <p className="text-muted-foreground text-xs text-balance">{label}</p>
        </div>
    );
}
