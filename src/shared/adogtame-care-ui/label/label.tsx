import type { ComponentProps, ReactElement } from 'react';

import { cn } from '@/shared/lib/utils';
import { Label as ShadcnLabel } from '@/shared/ui/label';

type ShadcnLabelProps = ComponentProps<typeof ShadcnLabel>;

/** Props of `Label`. Every other prop of the shadcn primitive is accepted too. */
export interface LabelProps extends ShadcnLabelProps {
    /** Id of the control being labelled. */
    htmlFor?: ShadcnLabelProps['htmlFor'];
    /** Extra classes, merged after the component's own styles. */
    className?: ShadcnLabelProps['className'];
    /** Content rendered inside. */
    children?: ShadcnLabelProps['children'];
}

function LabelRoot({ className, ...props }: LabelProps): ReactElement {
    return <ShadcnLabel className={cn('text-sm font-medium', className)} {...props} />;
}

/**
 * Accessible name of a form control.
 *
 * @example
 * <Label htmlFor="pet-name">{m.pet_name()}</Label>
 */
export const Label: typeof LabelRoot = LabelRoot;
