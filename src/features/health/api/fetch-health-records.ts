import type { ApiClient } from '@/shared/api/api-client';
import { type ApiResult, toApiResult } from '@/shared/api/api-result';
import { fetchAllPages } from '@/shared/api/fetch-all-pages';

import { HEALTH_KINDS } from '../model/health-kinds';
import { buildRecordSchema, type HealthRecord } from '../model/health-record';
import type { RecordField } from '../model/record-field';
import type { RecordKind } from '../model/record-kind';
import { buildCollectionPath, type RecordTarget } from './health-requests';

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
