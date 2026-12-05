import type { ComponentProps, ReactElement } from 'react';

import { EmptyHeader as ShadcnEmptyHeader } from '@/shared/ui/empty';

type ShadcnEmptyHeaderProps = ComponentProps<typeof ShadcnEmptyHeader>;

/** Props of `Empty.Header`. Every other prop of the shadcn primitive is accepted too. */
export interface EmptyHeaderProps extends ShadcnEmptyHeaderProps {
    /** Extra classes, merged after the component's own styles. */
    className?: ShadcnEmptyHeaderProps['className'];
    /** Content rendered inside. */
    children?: ShadcnEmptyHeaderProps['children'];
}

/**
 * Groups the media, title and description.
 * Use it as `Empty.Header`.
 */
export function EmptyHeader(props: EmptyHeaderProps): ReactElement {
    return <ShadcnEmptyHeader {...props} />;
}
