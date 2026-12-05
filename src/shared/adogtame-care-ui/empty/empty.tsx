import type { ComponentProps, ReactElement } from 'react';

import { Empty as ShadcnEmpty } from '@/shared/ui/empty';
import { EmptyContent } from './empty-content';
import { EmptyDescription } from './empty-description';
import { EmptyHeader } from './empty-header';
import { EmptyMedia } from './empty-media';
import { EmptyTitle } from './empty-title';

type ShadcnEmptyProps = ComponentProps<typeof ShadcnEmpty>;

/** Props of `Empty`. Every other prop of the shadcn primitive is accepted too. */
export interface EmptyProps extends ShadcnEmptyProps {
    /** Extra classes, merged after the component's own styles. */
    className?: ShadcnEmptyProps['className'];
    /** Content rendered inside. */
    children?: ShadcnEmptyProps['children'];
}

interface EmptyParts {
    Header: typeof EmptyHeader;
    Media: typeof EmptyMedia;
    Title: typeof EmptyTitle;
    Description: typeof EmptyDescription;
    Content: typeof EmptyContent;
}

function EmptyRoot(props: EmptyProps): ReactElement {
    return <ShadcnEmpty {...props} />;
}

/**
 * Placeholder for views without data.
 *
 * Parts: `Empty.Header`, `Empty.Media`, `Empty.Title`, `Empty.Description`, `Empty.Content`.
 *
 * @example
 * <Empty>
 *     <Empty.Header>
 *         <Empty.Title>{m.no_pets()}</Empty.Title>
 *     </Empty.Header>
 * </Empty>
 */
export const Empty: typeof EmptyRoot & EmptyParts = Object.assign(EmptyRoot, {
    Header: EmptyHeader,
    Media: EmptyMedia,
    Title: EmptyTitle,
    Description: EmptyDescription,
    Content: EmptyContent,
});
