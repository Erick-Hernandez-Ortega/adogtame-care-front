import type { ComponentProps, ReactElement } from 'react';

import { cn } from '@/shared/lib/utils';
import { TooltipContent as ShadcnTooltipContent } from '@/shared/ui/tooltip';

type ShadcnTooltipContentProps = ComponentProps<typeof ShadcnTooltipContent>;

/** Props of `Tooltip.Content`. Every other prop of the shadcn primitive is accepted too. */
export interface TooltipContentProps extends ShadcnTooltipContentProps {
    /**
     * Preferred side of the trigger where the popup opens.
     * @default 'top'
     */
    side?: ShadcnTooltipContentProps['side'];
    /**
     * Alignment of the popup relative to the trigger.
     * @default 'center'
     */
    align?: ShadcnTooltipContentProps['align'];
    /**
     * Distance in pixels between the trigger and the popup.
     * @default 4
     */
    sideOffset?: ShadcnTooltipContentProps['sideOffset'];
    /**
     * Offset in pixels along the alignment axis.
     * @default 0
     */
    alignOffset?: ShadcnTooltipContentProps['alignOffset'];
    /** Extra classes, merged after the component's own styles. */
    className?: string;
    /** Content rendered inside. */
    children?: ShadcnTooltipContentProps['children'];
}

/**
 * Popup with the hint. Includes its portal and arrow.
 * Use it as `Tooltip.Content`.
 */
export function TooltipContent({ className, ...props }: TooltipContentProps): ReactElement {
    return <ShadcnTooltipContent className={cn('rounded-lg', className)} {...props} />;
}
