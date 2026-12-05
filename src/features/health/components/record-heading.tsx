import type { ReactElement } from 'react';

import type { RecordSummary } from '../types/record-kind.types';

export function RecordHeading({ summary }: { summary: RecordSummary }): ReactElement {
    return (
        <div className="flex flex-wrap items-start justify-between gap-2">
            <h3 className="text-base font-semibold break-words">{summary.title}</h3>
            {summary.status !== undefined && (
                <span className="bg-secondary text-secondary-foreground rounded-full px-2 py-0.5 text-xs">
                    {summary.status}
                </span>
            )}
        </div>
    );
}
