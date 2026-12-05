import { createFileRoute } from '@tanstack/react-router';
import type { ReactElement } from 'react';

import { CalendarPage } from '@/app/layouts/calendar-page';
import { loadCalendar } from '@/app/loaders/load-calendar';
import type { CalendarData } from '@/app/types/agenda.types';
import type { RouterAppContext } from '@/app/types/router.types';
import type { ApiResult } from '@/shared/api/types/api-result.types';
import { m } from '@/shared/i18n/paraglide/messages.js';

export const Route = createFileRoute('/_private/calendar')({
    loader: async ({
        context,
        location,
    }: {
        context: RouterAppContext;
        location: { href: string };
    }): Promise<ApiResult<CalendarData>> =>
        await loadCalendar(context.queryClient, context.isReload(location.href)),
    head: () => ({ meta: [{ title: m.calendar_meta_title() }] }),
    component: CalendarRoute,
});

function CalendarRoute(): ReactElement {
    return <CalendarPage calendar={Route.useLoaderData()} />;
}
