import type { ReactElement } from 'react';

import { Card } from '@/shared/adogtame-care-ui/card/card';
import { DetailList } from '@/shared/adogtame-care-ui/detail-list/detail-list';
import { getLocale } from '@/shared/i18n/paraglide/runtime.js';

import { HEALTH_KINDS } from '../definitions/health-kinds';
import type { RecordCardProps } from '../types/record-card.types';
import type { RecordSummary } from '../types/record-kind.types';
import { RecordActions } from './record-actions';
import { RecordCardForm } from './record-card-form';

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
