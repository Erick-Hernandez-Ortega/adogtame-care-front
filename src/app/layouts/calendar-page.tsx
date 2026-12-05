import type { ReactElement } from 'react';

import { AgendaView } from '@/app/layouts/agenda-view';
import { NoActivePets } from '@/app/layouts/no-active-pets';
import type { CalendarData } from '@/app/types/agenda.types';
import { LoadError } from '@/shared/adogtame-care-ui/load-error/load-error';
import type { ApiResult } from '@/shared/api/types/api-result.types';
import { m } from '@/shared/i18n/paraglide/messages.js';

export function CalendarPage({ calendar }: { calendar: ApiResult<CalendarData> }): ReactElement {
    return (
        <div className="flex max-w-2xl flex-col gap-6">
            <div className="flex flex-col gap-1">
                <h1 className="text-[2rem] leading-tight font-bold">{m.navigation_calendar()}</h1>
                <p className="text-muted-foreground text-base">{m.calendar_description()}</p>
            </div>
            {!calendar.isSuccessful && <LoadError errorCode={calendar.errorCode} />}
            {calendar.isSuccessful && !calendar.data.hasPets && <NoActivePets />}
            {calendar.isSuccessful && calendar.data.hasPets && (
                <AgendaView agenda={calendar.data.agenda} />
            )}
        </div>
    );
}
