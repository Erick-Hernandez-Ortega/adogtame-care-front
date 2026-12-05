import type { ComponentProps, ReactElement } from 'react';

import { cn } from '@/shared/lib/utils';
import { EmptyMedia as ShadcnEmptyMedia } from '@/shared/ui/empty';

type ShadcnEmptyMediaProps = ComponentProps<typeof ShadcnEmptyMedia>;

/** Props of `Empty.Media`. Every other prop of the shadcn primitive is accepted too. */
export interface EmptyMediaProps extends ShadcnEmptyMediaProps {
    /**
     * Style: `default` or `icon`.
     * @default 'default'
     */
    variant?: ShadcnEmptyMediaProps['variant'];
    /** Extra classes, merged after the component's own styles. */
    className?: string;
    /** Content rendered inside. */
    children?: ShadcnEmptyMediaProps['children'];
}

/**
 * Illustration or icon.
 * Use it as `Empty.Media`.
 */
export function EmptyMedia({ className, ...props }: EmptyMediaProps): ReactElement {
    return <ShadcnEmptyMedia className={cn('rounded-xl', className)} {...props} />;
}
