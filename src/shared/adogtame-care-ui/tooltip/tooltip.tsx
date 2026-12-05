import type { ComponentProps, ReactElement } from 'react';

import { Tooltip as ShadcnTooltip } from '@/shared/ui/tooltip';
import { TooltipContent } from './tooltip-content';
import { TooltipProvider } from './tooltip-provider';
import { TooltipTrigger } from './tooltip-trigger';

type ShadcnTooltipProps = ComponentProps<typeof ShadcnTooltip>;

/** Props of `Tooltip`. Every other prop of the shadcn primitive is accepted too. */
export interface TooltipProps extends ShadcnTooltipProps {
    /** Whether the popup is open (controlled). */
    open?: ShadcnTooltipProps['open'];
    /**
     * Whether it starts open (uncontrolled).
     * @default false
     */
    defaultOpen?: ShadcnTooltipProps['defaultOpen'];
    /** Called when the popup opens or closes. */
    onOpenChange?: ShadcnTooltipProps['onOpenChange'];
    /** Content rendered inside. */
    children?: ShadcnTooltipProps['children'];
}

interface TooltipParts {
    Provider: typeof TooltipProvider;
    Trigger: typeof TooltipTrigger;
    Content: typeof TooltipContent;
}

function TooltipRoot(props: TooltipProps): ReactElement {
    return <ShadcnTooltip {...props} />;
}

/**
 * Short hint shown on hover or focus. Needs `Tooltip.Provider` above it.
 *
 * Parts: `Tooltip.Provider`, `Tooltip.Trigger`, `Tooltip.Content`.
 *
 * @example
 * <Tooltip.Provider>
 *     <Tooltip>
 *         <Tooltip.Trigger>{icon}</Tooltip.Trigger>
 *         <Tooltip.Content>{m.hint()}</Tooltip.Content>
 *     </Tooltip>
 * </Tooltip.Provider>
 */
export const Tooltip: typeof TooltipRoot & TooltipParts = Object.assign(TooltipRoot, {
    Provider: TooltipProvider,
    Trigger: TooltipTrigger,
    Content: TooltipContent,
});
