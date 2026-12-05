import { createFileRoute, notFound } from '@tanstack/react-router';
import type { ReactElement } from 'react';

import { ensureLoaded } from '@/app/guards/ensure-loaded';
import { useLoadedPet } from '@/app/guards/use-loaded-pet';
import type { RouterAppContext } from '@/app/types/router.types';
import { HealthPage } from '@/features/health/components/health-page';
import type { HealthRecord } from '@/features/health/contracts/health-record.contract';
import { healthRecordsQuery } from '@/features/health/queries/health-records.query';
import type { HealthKindId } from '@/features/health/types/record-kind.types';
import { isHealthKindId } from '@/features/health/utils/is-health-kind-id';
import type { ApiResult } from '@/shared/api/types/api-result.types';
import { loadQuery } from '@/shared/query/load-query';
import type { ApiQuery } from '@/shared/query/types/query.types';

interface HealthParams {
    petId: string;
    kind: string;
}

interface HealthData {
    kind: HealthKindId;
    records: ApiResult<HealthRecord[]>;
}

export const Route = createFileRoute('/_private/pets/$petId/health/$kind')({
    loader: async ({
        context,
        params,
        location,
    }: {
        context: RouterAppContext;
        params: HealthParams;
        location: { href: string };
    }): Promise<HealthData> => {
        const { petId, kind }: HealthParams = params;

        if (!isHealthKindId(kind)) {
            throw notFound();
        }

        const query: ApiQuery<HealthRecord[]> = healthRecordsQuery({ petId, kind });

        return {
            kind,
            records: ensureLoaded(
                await loadQuery(context.queryClient, query, context.isReload(location.href)),
            ),
        };
    },
    component: HealthRoute,
});

function HealthRoute(): ReactElement {
    const { kind, records }: HealthData = Route.useLoaderData();
    const pet: ReturnType<typeof useLoadedPet> = useLoadedPet();

    return (
        <HealthPage
            target={{ petId: pet.id, kind }}
            records={records}
            isReadOnly={pet.status !== 'ACTIVE'}
        />
    );
}
