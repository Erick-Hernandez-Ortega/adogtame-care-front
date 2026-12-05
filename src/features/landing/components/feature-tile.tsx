import type { LucideIcon } from 'lucide-react';
import type { ReactElement } from 'react';

import { Card } from '@/shared/adogtame-care-ui/card/card';
import { cn } from '@/shared/lib/utils';

export type FeatureTone = 'brand' | 'highlight' | 'success' | 'info';

export interface Feature {
    icon: LucideIcon;
    tone: FeatureTone;
    title: string;
    description: string;
}

interface FeatureTileProps {
    feature: Feature;
    /** Fills the whole tile with the tone, instead of only the icon. */
    isTinted?: boolean;
}

const ICON_CLASSES: Record<FeatureTone, string> = {
    brand: 'bg-brand-soft text-primary',
    highlight: 'bg-highlight-soft text-highlight',
    success: 'bg-success-soft text-success',
    info: 'bg-info-soft text-info',
};

const TILE_CLASSES: Record<FeatureTone, string> = {
    brand: 'bg-brand-soft',
    highlight: 'bg-highlight-soft',
    success: 'bg-success-soft',
    info: 'bg-info-soft',
};

export function FeatureTile({ feature, isTinted = false }: FeatureTileProps): ReactElement {
    const Icon: LucideIcon = feature.icon;

    return (
        <Card
            className={cn(
                'h-full items-center text-center',
                isTinted && TILE_CLASSES[feature.tone],
            )}
        >
            <Card.Content className="flex flex-col items-center gap-3">
                <span
                    className={cn(
                        'flex size-12 items-center justify-center rounded-full',
                        ICON_CLASSES[feature.tone],
                        isTinted && 'bg-card/80',
                    )}
                >
                    <Icon aria-hidden="true" className="size-6" />
                </span>
                <h3 className="text-base font-semibold">{feature.title}</h3>
                <p className="text-muted-foreground">{feature.description}</p>
            </Card.Content>
        </Card>
    );
}
