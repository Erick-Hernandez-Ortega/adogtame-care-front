import { CalendarDays, Heart, ShieldCheck, Users } from 'lucide-react';
import type { ReactElement } from 'react';

import { m } from '@/shared/i18n/paraglide/messages.js';

import type { Feature } from '../types/feature.types';
import { FeatureTile } from './feature-tile';

export function HighlightsSection(): ReactElement {
    const highlights: Feature[] = [
        {
            icon: Heart,
            tone: 'brand',
            title: m.highlight_health_title(),
            description: m.highlight_health_description(),
        },
        {
            icon: CalendarDays,
            tone: 'brand',
            title: m.highlight_routines_title(),
            description: m.highlight_routines_description(),
        },
        {
            icon: Users,
            tone: 'brand',
            title: m.highlight_sharing_title(),
            description: m.highlight_sharing_description(),
        },
        {
            icon: ShieldCheck,
            tone: 'success',
            title: m.highlight_security_title(),
            description: m.highlight_security_description(),
        },
    ];

    return (
        <section id="features" className="mx-auto max-w-6xl scroll-mt-6 px-6 py-6">
            <h2 className="sr-only">{m.highlights_title()}</h2>
            <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                {highlights.map(
                    (highlight: Feature): ReactElement => (
                        <li key={highlight.title}>
                            <FeatureTile feature={highlight} />
                        </li>
                    ),
                )}
            </ul>
        </section>
    );
}
