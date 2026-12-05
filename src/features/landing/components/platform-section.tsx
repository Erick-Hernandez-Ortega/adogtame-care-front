import { CalendarCheck, Heart, PawPrint, Users } from 'lucide-react';
import type { ReactElement } from 'react';

import { m } from '@/shared/i18n/paraglide/messages.js';

import type { Feature } from '../types/feature.types';
import { FeatureTile } from './feature-tile';

export function PlatformSection(): ReactElement {
    const areas: Feature[] = [
        {
            icon: PawPrint,
            tone: 'brand',
            title: m.platform_pets_title(),
            description: m.platform_pets_description(),
        },
        {
            icon: Heart,
            tone: 'highlight',
            title: m.platform_health_title(),
            description: m.platform_health_description(),
        },
        {
            icon: CalendarCheck,
            tone: 'success',
            title: m.platform_routines_title(),
            description: m.platform_routines_description(),
        },
        {
            icon: Users,
            tone: 'info',
            title: m.platform_collaboration_title(),
            description: m.platform_collaboration_description(),
        },
    ];

    return (
        <section className="mx-auto flex max-w-6xl flex-col gap-8 px-6 py-12">
            <div className="flex flex-col gap-2 text-center">
                <h2 className="text-2xl font-semibold text-balance">{m.platform_title()}</h2>
                <p className="text-muted-foreground text-base">{m.platform_description()}</p>
            </div>
            <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                {areas.map(
                    (area: Feature): ReactElement => (
                        <li key={area.title}>
                            <FeatureTile feature={area} isTinted />
                        </li>
                    ),
                )}
            </ul>
        </section>
    );
}
