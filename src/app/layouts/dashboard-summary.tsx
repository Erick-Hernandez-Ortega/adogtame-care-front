import { CalendarCheck, PawPrint, Syringe } from 'lucide-react';
import type { ReactElement } from 'react';

import type { TodayCare } from '@/features/care/types/care-view.types';
import type { UpcomingVaccine } from '@/features/health/types/upcoming-vaccine.types';
import { StatTile } from '@/shared/adogtame-care-ui/stat-tile/stat-tile';
import type { ApiResult } from '@/shared/api/types/api-result.types';
import { m } from '@/shared/i18n/paraglide/messages.js';

interface DashboardSummaryProps {
    petCount: number;
    care: ApiResult<TodayCare>;
    vaccines: ApiResult<UpcomingVaccine[]>;
}

/** Counts of what the dashboard lists below, so they cost no extra requests. */
export function DashboardSummary(props: DashboardSummaryProps): ReactElement {
    const { petCount, care, vaccines }: DashboardSummaryProps = props;

    return (
        <ul aria-label={m.summary_title()} className="grid max-w-2xl grid-cols-3 gap-3">
            <li>
                <StatTile label={m.summary_pets()} value={petCount} icon={PawPrint} tone="brand" />
            </li>
            <li>
                <StatTile
                    label={m.summary_pending_care()}
                    value={care.isSuccessful ? care.data.pending.length : null}
                    icon={CalendarCheck}
                    tone="highlight"
                />
            </li>
            <li>
                <StatTile
                    label={m.summary_vaccines()}
                    value={vaccines.isSuccessful ? vaccines.data.length : null}
                    icon={Syringe}
                    tone="success"
                />
            </li>
        </ul>
    );
}
