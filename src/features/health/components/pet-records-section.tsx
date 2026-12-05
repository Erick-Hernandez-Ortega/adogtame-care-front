import { Link } from '@tanstack/react-router';
import type { ReactElement } from 'react';

import { Card } from '@/shared/adogtame-care-ui/card/card';
import type { PetGroup } from '@/shared/api/types/pet-group.types';
import { m } from '@/shared/i18n/paraglide/messages.js';
import { getLocale } from '@/shared/i18n/paraglide/runtime.js';

import type { HealthRecord } from '../contracts/health-record.contract';
import { HEALTH_KINDS } from '../definitions/health-kinds';
import { pickOverviewRecords } from '../mappers/pick-overview-records';
import type { HealthKindId, RecordKind } from '../types/record-kind.types';
import { RecordPreview } from './record-preview';

interface PetRecordsSectionProps {
    kind: HealthKindId;
    group: PetGroup<HealthRecord[]>;
}

/** One kind of record of one pet, among those of every pet. */
export function PetRecordsSection({ kind, group }: PetRecordsSectionProps): ReactElement {
    const { pet, data }: PetGroup<HealthRecord[]> = group;
    const definition: RecordKind = HEALTH_KINDS[kind];
    const shown: HealthRecord[] = pickOverviewRecords(definition, data);
    const hidden: number = data.length - shown.length;
    const titleId: string = `health-of-${pet.id}`;

    return (
        <section aria-labelledby={titleId} className="flex flex-col gap-3">
            <div className="flex flex-wrap items-baseline justify-between gap-2">
                <h2 id={titleId} className="text-xl font-semibold break-words">
                    {pet.name}
                </h2>
                <Link
                    to="/pets/$petId/health/$kind"
                    params={{ petId: pet.id, kind }}
                    className="text-primary text-sm font-medium"
                >
                    {m.health_all_open({ pet: pet.name })}
                </Link>
            </div>
            {shown.length === 0 ? (
                <p className="bg-card text-muted-foreground rounded-2xl border p-6 text-center text-sm">
                    {data.length === 0 ? m.health_empty() : m.health_all_nothing_current()}
                </p>
            ) : (
                <Card>
                    <Card.Content>
                        <ul className="divide-y">
                            {shown.map(
                                (record: HealthRecord): ReactElement => (
                                    <li key={record.id} className="py-4 first:pt-0 last:pb-0">
                                        <RecordPreview
                                            summary={definition.summarize(record, getLocale())}
                                        />
                                    </li>
                                ),
                            )}
                        </ul>
                    </Card.Content>
                </Card>
            )}
            {hidden > 0 && (
                <p className="text-muted-foreground text-xs">
                    {m.health_all_more({ count: hidden })}
                </p>
            )}
        </section>
    );
}
