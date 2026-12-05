import type { ReactElement } from 'react';

import { LoadError } from '@/shared/adogtame-care-ui/load-error/load-error';
import type { ApiResult } from '@/shared/api/api-result';

import type { RecordTarget } from '../api/health-requests';
import { HEALTH_KINDS } from '../model/health-kinds';
import type { HealthRecord } from '../model/health-record';
import { HealthRecords } from './health-records';
import { HealthSectionNav } from './health-section-nav';

interface HealthPageProps {
    target: RecordTarget;
    records: ApiResult<HealthRecord[]>;
    isReadOnly: boolean;
}

export function HealthPage({ target, records, isReadOnly }: HealthPageProps): ReactElement {
    return (
        <section aria-labelledby="health-title" className="flex max-w-2xl flex-col gap-4">
            <HealthSectionNav petId={target.petId} />
            <h2 id="health-title" className="text-xl font-semibold">
                {HEALTH_KINDS[target.kind].getTitle()}
            </h2>
            {records.isSuccessful ? (
                <HealthRecords
                    key={`${target.petId}-${target.kind}`}
                    target={target}
                    records={records.data}
                    isReadOnly={isReadOnly}
                />
            ) : (
                <LoadError errorCode={records.errorCode} />
            )}
        </section>
    );
}
