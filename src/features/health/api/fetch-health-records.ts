import { toApiResult } from '@/shared/api/api-result';
import { fetchAllPages } from '@/shared/api/fetch-all-pages';
import type { ApiClient } from '@/shared/api/types/api-client.types';
import type { ApiResult } from '@/shared/api/types/api-result.types';

import type { RecordTarget } from '../contracts/health-inputs.contract';
import type { HealthRecord } from '../contracts/health-record.contract';
import { HEALTH_KINDS } from '../definitions/health-kinds';
import { buildRecordSchema } from '../schemas/health-record.schema';
import type { RecordField, RecordKind } from '../types/record-kind.types';
import { buildCollectionPath } from './health-requests';

export function fetchHealthRecords(
    client: ApiClient,
    target: RecordTarget,
): Promise<ApiResult<HealthRecord[]>> {
    const kind: RecordKind = HEALTH_KINDS[target.kind];
    const fields: string[] = [
        ...kind.fields.map((field: RecordField): string => field.name),
        ...kind.readOnlyFields,
    ];

    return toApiResult(
        (): Promise<HealthRecord[]> =>
            fetchAllPages(client, buildCollectionPath(target), buildRecordSchema(fields)),
    );
}
