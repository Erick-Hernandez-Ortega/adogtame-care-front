import type { ComponentProps, ReactElement } from 'react';

import { TooltipTrigger as ShadcnTooltipTrigger } from '@/shared/ui/tooltip';

type ShadcnTooltipTriggerProps = ComponentProps<typeof ShadcnTooltipTrigger>;

/** Props of `Tooltip.Trigger`. Every other prop of the shadcn primitive is accepted too. */
export interface TooltipTriggerProps extends ShadcnTooltipTriggerProps {
    /** Replaces the rendered element or composes it with another component. */
    render?: ShadcnTooltipTriggerProps['render'];
    /** Extra classes, merged after the component's own styles. */
    className?: ShadcnTooltipTriggerProps['className'];
    /** Content rendered inside. */
    children?: ShadcnTooltipTriggerProps['children'];
}

/**
 * Element that shows the tooltip.
 * Use it as `Tooltip.Trigger`.
 */
export function TooltipTrigger(props: TooltipTriggerProps): ReactElement {
    return <ShadcnTooltipTrigger {...props} />;
}
