import { type ReactElement, useState } from 'react';

import { m } from '@/shared/i18n/paraglide/messages.js';

import type { RecordTarget } from '../contracts/health-inputs.contract';
import type { HealthRecord } from '../contracts/health-record.contract';
import type { ActiveForm } from '../types/record-form.types';
import { NewRecord } from './new-record';
import { RecordCard } from './record-card';

interface HealthRecordsProps {
    target: RecordTarget;
    records: HealthRecord[];
    isReadOnly: boolean;
}

export function HealthRecords({ target, records, isReadOnly }: HealthRecordsProps): ReactElement {
    const [activeForm, setActiveForm] = useState<ActiveForm>(null);

    return (
        <div className="flex flex-col gap-4">
            {isReadOnly ? (
                <p className="text-muted-foreground text-sm">{m.health_read_only()}</p>
            ) : (
                <NewRecord
                    target={target}
                    isOpen={activeForm?.mode === 'create'}
                    onOpen={setActiveForm}
                />
            )}
            {records.length === 0 && (
                <p className="bg-card text-muted-foreground rounded-2xl border p-8 text-center text-sm">
                    {m.health_empty()}
                </p>
            )}
            <ul className="flex flex-col gap-3">
                {records.map(
                    (record: HealthRecord): ReactElement => (
                        <li key={record.id}>
                            <RecordCard
                                target={target}
                                record={record}
                                isReadOnly={isReadOnly}
                                activeForm={activeForm}
                                onOpen={setActiveForm}
                            />
                        </li>
                    ),
                )}
            </ul>
        </div>
    );
}
