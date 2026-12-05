import type { ComponentProps, ReactElement } from 'react';

import { PopoverTrigger as ShadcnPopoverTrigger } from '@/shared/ui/popover';

type ShadcnPopoverTriggerProps = ComponentProps<typeof ShadcnPopoverTrigger>;

/** Props of `Popover.Trigger`. Every other prop of the shadcn primitive is accepted too. */
export interface PopoverTriggerProps extends ShadcnPopoverTriggerProps {
    /** Extra classes, merged after the component's own styles. */
    className?: ShadcnPopoverTriggerProps['className'];
    /** Content rendered inside. */
    children?: ShadcnPopoverTriggerProps['children'];
}

/** Button that opens the popover. Use it as `Popover.Trigger`. */
export function PopoverTrigger(props: PopoverTriggerProps): ReactElement {
    return <ShadcnPopoverTrigger {...props} />;
}
