import { type ReactElement, type ReactNode, useId } from 'react';

import { Card } from '@/shared/adogtame-care-ui/card/card';

interface AgendaSectionProps {
    title: string;
    /** List items. */
    children: ReactNode;
}

export function AgendaSection({ title, children }: AgendaSectionProps): ReactElement {
    const titleId: string = useId();

    return (
        <section aria-labelledby={titleId} className="flex flex-col gap-3">
            <h2 id={titleId} className="text-xl font-semibold">
                {title}
            </h2>
            <Card>
                <Card.Content>
                    <ul className="divide-y">{children}</ul>
                </Card.Content>
            </Card>
        </section>
    );
}
