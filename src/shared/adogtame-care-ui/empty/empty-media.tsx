import type { ComponentProps, ReactElement } from 'react';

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
    className?: ShadcnEmptyMediaProps['className'];
    /** Content rendered inside. */
    children?: ShadcnEmptyMediaProps['children'];
}

/**
 * Illustration or icon.
 * Use it as `Empty.Media`.
 */
export function EmptyMedia(props: EmptyMediaProps): ReactElement {
    return <ShadcnEmptyMedia {...props} />;
}
