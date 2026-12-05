import type { ReactElement } from 'react';

import { Card } from '@/shared/adogtame-care-ui/card/card';

import type { CareHistoryEntry } from '../types/care-view.types';
import { CareHistoryItem } from './care-history-item';

export function CareHistoryList({ entries }: { entries: CareHistoryEntry[] }): ReactElement {
    return (
        <Card>
            <Card.Content>
                <ul className="divide-y">
                    {entries.map(
                        (entry: CareHistoryEntry): ReactElement => (
                            <CareHistoryItem key={entry.id} entry={entry} />
                        ),
                    )}
                </ul>
            </Card.Content>
        </Card>
    );
}
