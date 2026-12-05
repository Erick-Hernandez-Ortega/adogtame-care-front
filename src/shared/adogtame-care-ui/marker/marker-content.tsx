import type { ComponentProps, ReactElement } from 'react';

import { MarkerContent as ShadcnMarkerContent } from '@/shared/ui/marker';

type ShadcnMarkerContentProps = ComponentProps<typeof ShadcnMarkerContent>;

/** Props of `Marker.Content`. Every other prop of the shadcn primitive is accepted too. */
export interface MarkerContentProps extends ShadcnMarkerContentProps {
    /** Extra classes, merged after the component's own styles. */
    className?: ShadcnMarkerContentProps['className'];
    /** Content rendered inside. */
    children?: ShadcnMarkerContentProps['children'];
}

/**
 * Text of the marker.
 * Use it as `Marker.Content`.
 */
export function MarkerContent(props: MarkerContentProps): ReactElement {
    return <ShadcnMarkerContent {...props} />;
}
