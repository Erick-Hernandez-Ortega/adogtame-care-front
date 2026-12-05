import type { ComponentProps, ReactElement } from 'react';

import { EmptyTitle as ShadcnEmptyTitle } from '@/shared/ui/empty';

type ShadcnEmptyTitleProps = ComponentProps<typeof ShadcnEmptyTitle>;

/** Props of `Empty.Title`. Every other prop of the shadcn primitive is accepted too. */
export interface EmptyTitleProps extends ShadcnEmptyTitleProps {
    /** Extra classes, merged after the component's own styles. */
    className?: ShadcnEmptyTitleProps['className'];
    /** Content rendered inside. */
    children?: ShadcnEmptyTitleProps['children'];
}

/**
 * Short statement of what is missing.
 * Use it as `Empty.Title`.
 */
export function EmptyTitle(props: EmptyTitleProps): ReactElement {
    return <ShadcnEmptyTitle {...props} />;
}
