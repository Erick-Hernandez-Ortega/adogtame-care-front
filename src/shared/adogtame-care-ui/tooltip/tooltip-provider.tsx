import type { ComponentProps, ReactElement } from 'react';

import { TooltipProvider as ShadcnTooltipProvider } from '@/shared/ui/tooltip';

type ShadcnTooltipProviderProps = ComponentProps<typeof ShadcnTooltipProvider>;

/** Props of `Tooltip.Provider`. Every other prop of the shadcn primitive is accepted too. */
export interface TooltipProviderProps extends ShadcnTooltipProviderProps {
    /**
     * Milliseconds before opening.
     * @default 0
     */
    delay?: ShadcnTooltipProviderProps['delay'];
    /** Content rendered inside. */
    children?: ShadcnTooltipProviderProps['children'];
}

/**
 * Shares the opening delay between tooltips.
 * Use it as `Tooltip.Provider`.
 */
export function TooltipProvider(props: TooltipProviderProps): ReactElement {
    return <ShadcnTooltipProvider {...props} />;
}
