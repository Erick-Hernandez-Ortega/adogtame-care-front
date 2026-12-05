import type { ComponentProps, ReactElement } from 'react';

import { MessageScrollerProvider as ShadcnMessageScrollerProvider } from '@/shared/ui/message-scroller';

type ShadcnMessageScrollerProviderProps = ComponentProps<typeof ShadcnMessageScrollerProvider>;

/**
 * Props of `MessageScroller.Provider`. Every other prop of the shadcn primitive is accepted
 * too.
 */
export interface MessageScrollerProviderProps extends ShadcnMessageScrollerProviderProps {
    /** Content rendered inside. */
    children?: ShadcnMessageScrollerProviderProps['children'];
}

/**
 * Holds the scroll state shared by the other parts.
 * Use it as `MessageScroller.Provider`.
 */
export function MessageScrollerProvider(props: MessageScrollerProviderProps): ReactElement {
    return <ShadcnMessageScrollerProvider {...props} />;
}
