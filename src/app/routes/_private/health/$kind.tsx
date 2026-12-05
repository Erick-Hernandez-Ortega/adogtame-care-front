import { createFileRoute, notFound } from '@tanstack/react-router';
import type { ReactElement } from 'react';

import { NoActivePets } from '@/app/layouts/no-active-pets';
import { loadForActivePets } from '@/app/loaders/load-for-active-pets';
import type { RouterAppContext } from '@/app/types/router.types';
import { AllHealthPage } from '@/features/health/components/all-health-page';
import type { HealthRecord } from '@/features/health/contracts/health-record.contract';
import { healthRecordsQuery } from '@/features/health/queries/health-records.query';
import type { HealthOverview } from '@/features/health/types/health-overview.types';
import { isHealthKindId } from '@/features/health/utils/is-health-kind-id';
import { getCurrentUtcDate } from '@/shared/date/get-current-utc-date';
import { m } from '@/shared/i18n/paraglide/messages.js';
import type { ApiQuery } from '@/shared/query/types/query.types';

export const Route = createFileRoute('/_private/health/$kind')({
    loader: async ({
        context,
        params,
        location,
    }: {
        context: RouterAppContext;
        params: { kind: string };
        location: { href: string };
    }): Promise<HealthOverview> => {
        const kind: string = params.kind;

        if (!isHealthKindId(kind)) {
            throw notFound();
        }

        const build = (petId: string): ApiQuery<HealthRecord[]> =>
            healthRecordsQuery({ petId, kind });

        return {
            kind,
            today: getCurrentUtcDate(),
            groups: await loadForActivePets(
                context.queryClient,
                context.isReload(location.href),
                build,
            ),
        };
    },
    head: () => ({ meta: [{ title: m.health_meta_title() }] }),
    component: AllHealthRoute,
});

function AllHealthRoute(): ReactElement {
    return <AllHealthPage overview={Route.useLoaderData()} withoutPets={<NoActivePets />} />;
}
