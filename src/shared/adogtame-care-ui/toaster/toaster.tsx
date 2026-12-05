import type { ComponentProps, ReactElement } from 'react';

import { m } from '@/shared/i18n/paraglide/messages.js';
import { Toaster as ShadcnToaster } from '@/shared/ui/sonner';

type ShadcnToasterProps = ComponentProps<typeof ShadcnToaster>;

/** Props of `Toaster`. Every other prop of the shadcn primitive is accepted too. */
export interface ToasterProps extends ShadcnToasterProps {
    /**
     * Color scheme. The design is light only.
     * @default 'light'
     */
    theme?: ShadcnToasterProps['theme'];
    /**
     * Colors toasts by type.
     * @default true
     */
    richColors?: ShadcnToasterProps['richColors'];
    /**
     * Screen corner where toasts appear.
     * @default 'bottom-right'
     */
    position?: ShadcnToasterProps['position'];
    /**
     * Accessible name of the notification region.
     * @default translated "Notifications"
     */
    containerAriaLabel?: ShadcnToasterProps['containerAriaLabel'];
    /** Extra classes, merged after the component's own styles. */
    className?: ShadcnToasterProps['className'];
}

function ToasterRoot({
    theme = 'light',
    richColors = true,
    containerAriaLabel = m.notifications(),
    ...props
}: ToasterProps): ReactElement {
    return (
        <ShadcnToaster
            theme={theme}
            richColors={richColors}
            containerAriaLabel={containerAriaLabel}
            {...props}
        />
    );
}

/**
 * Outlet for toast notifications. Render it once, at the root.
 *
 * @example
 * <Toaster position="top-center" />
 */
export const Toaster: typeof ToasterRoot = ToasterRoot;
