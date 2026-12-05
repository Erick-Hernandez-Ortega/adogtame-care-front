import type { ComponentProps, ReactElement } from 'react';

import { MarkerIcon as ShadcnMarkerIcon } from '@/shared/ui/marker';

type ShadcnMarkerIconProps = ComponentProps<typeof ShadcnMarkerIcon>;

/** Props of `Marker.Icon`. Every other prop of the shadcn primitive is accepted too. */
export interface MarkerIconProps extends ShadcnMarkerIconProps {
    /** Extra classes, merged after the component's own styles. */
    className?: ShadcnMarkerIconProps['className'];
    /** Content rendered inside. */
    children?: ShadcnMarkerIconProps['children'];
}

/**
 * Decorative icon, hidden from assistive technology.
 * Use it as `Marker.Icon`.
 */
export function MarkerIcon(props: MarkerIconProps): ReactElement {
    return <ShadcnMarkerIcon {...props} />;
}
