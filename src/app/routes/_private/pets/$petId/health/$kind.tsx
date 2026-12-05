import { createFileRoute, notFound } from '@tanstack/react-router';
import type { ReactElement } from 'react';

import { ensureLoaded } from '@/app/guards/ensure-loaded';
import { useLoadedPet } from '@/app/guards/use-loaded-pet';
import { listHealthRecords } from '@/features/health/api/list-health-records';
import { HealthPage } from '@/features/health/components/health-page';
import type { HealthRecord } from '@/features/health/contracts/health-record.contract';
import type { HealthKindId } from '@/features/health/types/record-kind.types';
import { isHealthKindId } from '@/features/health/utils/is-health-kind-id';
import type { ApiResult } from '@/shared/api/types/api-result.types';

interface HealthParams {
    petId: string;
    kind: string;
}

interface HealthData {
    kind: HealthKindId;
    records: ApiResult<HealthRecord[]>;
}

export const Route = createFileRoute('/_private/pets/$petId/health/$kind')({
    loader: async ({ params }: { params: HealthParams }): Promise<HealthData> => {
        const { petId, kind }: HealthParams = params;

        if (!isHealthKindId(kind)) {
            throw notFound();
        }

        return { kind, records: ensureLoaded(await listHealthRecords({ data: { petId, kind } })) };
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
