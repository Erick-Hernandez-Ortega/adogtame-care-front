import type { ComponentProps, ReactElement } from 'react';

import { EmptyDescription as ShadcnEmptyDescription } from '@/shared/ui/empty';

type ShadcnEmptyDescriptionProps = ComponentProps<typeof ShadcnEmptyDescription>;

/** Props of `Empty.Description`. Every other prop of the shadcn primitive is accepted too. */
export interface EmptyDescriptionProps extends ShadcnEmptyDescriptionProps {
    /** Extra classes, merged after the component's own styles. */
    className?: ShadcnEmptyDescriptionProps['className'];
    /** Content rendered inside. */
    children?: ShadcnEmptyDescriptionProps['children'];
}

/**
 * Explanation or next step.
 * Use it as `Empty.Description`.
 */
export function EmptyDescription(props: EmptyDescriptionProps): ReactElement {
    return <ShadcnEmptyDescription {...props} />;
}
