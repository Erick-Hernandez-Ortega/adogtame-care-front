import type { ReactElement } from 'react';

import { Card } from '@/shared/adogtame-care-ui/card/card';
import { DetailList } from '@/shared/adogtame-care-ui/detail-list/detail-list';
import { getLocale } from '@/shared/i18n/paraglide/runtime.js';

import type { RecordTarget } from '../api/health-requests';
import type { ActiveForm } from '../model/active-form';
import { HEALTH_KINDS } from '../model/health-kinds';
import type { HealthRecord } from '../model/health-record';
import type { RecordSummary } from '../model/record-kind';
import { RecordActions } from './record-actions';
import { RecordCardForm } from './record-card-form';

export interface RecordCardProps {
    target: RecordTarget;
    record: HealthRecord;
    isReadOnly: boolean;
    activeForm: ActiveForm;
    onOpen: (form: ActiveForm) => void;
}

export function RecordCard(props: RecordCardProps): ReactElement {
    const { target, record, activeForm, onOpen }: RecordCardProps = props;
    const summary: RecordSummary = HEALTH_KINDS[target.kind].summarize(record, getLocale());
    const isEditing: boolean =
        activeForm !== null && activeForm.mode !== 'create' && activeForm.recordId === record.id;

    return (
        <Card>
            <Card.Content className="flex flex-col gap-4">
                {isEditing ? (
                    <RecordCardForm {...props} />
                ) : (
                    <>
                        <div className="flex flex-wrap items-start justify-between gap-2">
                            <h3 className="text-base font-semibold break-words">{summary.title}</h3>
                            {summary.status !== undefined && (
                                <span className="bg-secondary text-secondary-foreground rounded-full px-2 py-0.5 text-xs">
                                    {summary.status}
                                </span>
                            )}
                        </div>
                        <DetailList
                            items={summary.details.filter((item): boolean => !!item.value)}
                        />
                        {!props.isReadOnly && (
                            <RecordActions target={target} record={record} onOpen={onOpen} />
                        )}
                    </>
                )}
            </Card.Content>
        </Card>
    );
}
