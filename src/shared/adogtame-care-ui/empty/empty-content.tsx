import type { ComponentProps, ReactElement } from 'react';

import { EmptyContent as ShadcnEmptyContent } from '@/shared/ui/empty';

type ShadcnEmptyContentProps = ComponentProps<typeof ShadcnEmptyContent>;

/** Props of `Empty.Content`. Every other prop of the shadcn primitive is accepted too. */
export interface EmptyContentProps extends ShadcnEmptyContentProps {
    /** Extra classes, merged after the component's own styles. */
    className?: ShadcnEmptyContentProps['className'];
    /** Content rendered inside. */
    children?: ShadcnEmptyContentProps['children'];
}

/**
 * Actions the user can take.
 * Use it as `Empty.Content`.
 */
export function EmptyContent(props: EmptyContentProps): ReactElement {
    return <ShadcnEmptyContent {...props} />;
}
