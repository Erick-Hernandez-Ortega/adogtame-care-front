import type { ReactElement } from 'react';

import { DetailList } from '@/shared/adogtame-care-ui/detail-list/detail-list';

import type { RecordSummary } from '../types/record-kind.types';
import { RecordHeading } from './record-heading';

/** A record to read, without actions. */
export function RecordPreview({ summary }: { summary: RecordSummary }): ReactElement {
    return (
        <div className="flex flex-col gap-3">
            <RecordHeading summary={summary} />
            <DetailList items={summary.details.filter((item): boolean => !!item.value)} />
        </div>
    );
}
