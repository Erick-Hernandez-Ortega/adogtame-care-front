import type { ReactElement } from 'react';

import { Card } from '@/shared/adogtame-care-ui/card/card';
import { LoadError } from '@/shared/adogtame-care-ui/load-error/load-error';
import type { ApiResult } from '@/shared/api/types/api-result.types';
import { m } from '@/shared/i18n/paraglide/messages.js';

import type { CareHistoryEntry } from '../types/care-view.types';
import { CareHistoryItem } from './care-history-item';
import { CareSectionNav } from './care-section-nav';

interface CareHistoryPageProps {
    petId: string;
    history: ApiResult<CareHistoryEntry[]>;
}

export function CareHistoryPage({ petId, history }: CareHistoryPageProps): ReactElement {
    return (
        <section aria-labelledby="history-title" className="flex max-w-2xl flex-col gap-4">
            <CareSectionNav petId={petId} />
            <h2 id="history-title" className="text-xl font-semibold">
                {m.care_history_title()}
            </h2>
            {!history.isSuccessful && <LoadError errorCode={history.errorCode} />}
            {history.isSuccessful && history.data.length === 0 && (
                <p className="bg-card text-muted-foreground rounded-2xl border p-8 text-center text-sm">
                    {m.care_history_empty()}
                </p>
            )}
            {history.isSuccessful && history.data.length > 0 && (
                <Card>
                    <Card.Content>
                        <ul className="divide-y">
                            {history.data.map(
                                (entry: CareHistoryEntry): ReactElement => (
                                    <CareHistoryItem key={entry.id} entry={entry} />
                                ),
                            )}
                        </ul>
                    </Card.Content>
                </Card>
            )}
        </section>
    );
}
