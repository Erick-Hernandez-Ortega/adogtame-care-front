import type { ReactElement } from 'react';

import { LoadError } from '@/shared/adogtame-care-ui/load-error/load-error';
import type { ApiResult } from '@/shared/api/types/api-result.types';

import type { RecordTarget } from '../contracts/health-inputs.contract';
import type { HealthRecord } from '../contracts/health-record.contract';
import { HEALTH_KINDS } from '../definitions/health-kinds';
import { HealthRecords } from './health-records';
import { HealthSectionNav } from './health-section-nav';
import { WeightChart } from './weight-chart';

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
            {target.kind === 'weight' && records.isSuccessful && (
                <WeightChart records={records.data} />
            )}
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
