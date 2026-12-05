import type { ComponentProps, ReactElement } from 'react';

import { Marker as ShadcnMarker } from '@/shared/ui/marker';
import { MarkerContent } from './marker-content';
import { MarkerIcon } from './marker-icon';

type ShadcnMarkerProps = ComponentProps<typeof ShadcnMarker>;

/** Props of `Marker`. Every other prop of the shadcn primitive is accepted too. */
export interface MarkerProps extends ShadcnMarkerProps {
    /**
     * Style: `default`, `separator` or `border`.
     * @default 'default'
     */
    variant?: ShadcnMarkerProps['variant'];
    /** Replaces the rendered element or composes it with another component. */
    render?: ShadcnMarkerProps['render'];
    /** Extra classes, merged after the component's own styles. */
    className?: ShadcnMarkerProps['className'];
    /** Content rendered inside. */
    children?: ShadcnMarkerProps['children'];
}

interface MarkerParts {
    Icon: typeof MarkerIcon;
    Content: typeof MarkerContent;
}

function MarkerRoot(props: MarkerProps): ReactElement {
    return <ShadcnMarker {...props} />;
}

/**
 * Inline annotation or separator within a list or conversation.
 *
 * Parts: `Marker.Icon`, `Marker.Content`.
 *
 * @example
 * <Marker variant="separator">
 *     <Marker.Content>{dateLabel}</Marker.Content>
 * </Marker>
 */
export const Marker: typeof MarkerRoot & MarkerParts = Object.assign(MarkerRoot, {
    Icon: MarkerIcon,
    Content: MarkerContent,
});
