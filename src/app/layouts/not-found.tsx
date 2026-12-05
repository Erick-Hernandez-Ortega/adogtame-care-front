import type { ReactElement } from 'react';

import { m } from '@/shared/i18n/paraglide/messages.js';

export function NotFound(): ReactElement {
    return <main className="px-4 py-8">{m.not_found()}</main>;
}
