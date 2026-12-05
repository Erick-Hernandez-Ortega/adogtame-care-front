import { Link } from '@tanstack/react-router';
import type { ReactElement } from 'react';

import { getLocale } from '@/shared/i18n/paraglide/runtime.js';
import { cn } from '@/shared/lib/utils';

import { describeDueDate } from '../messages/describe-due-date';
import type { UpcomingVaccine } from '../types/upcoming-vaccine.types';

interface UpcomingVaccineItemProps {
    vaccine: UpcomingVaccine;
    petName: string | undefined;
}

export function UpcomingVaccineItem(props: UpcomingVaccineItemProps): ReactElement {
    const { vaccine, petName }: UpcomingVaccineItemProps = props;

    return (
        <li className="flex flex-wrap items-center justify-between gap-3 py-4 first:pt-0 last:pb-0">
            <div className="flex min-w-0 flex-col items-start gap-1">
                <h3 className="text-base font-semibold break-words">{vaccine.vaccineName}</h3>
                <Link
                    to="/pets/$petId/health/$kind"
                    params={{ petId: vaccine.petId, kind: 'vaccinations' }}
                    className="text-primary text-sm font-medium"
                >
                    {petName}
                </Link>
            </div>
            <span
                className={cn(
                    'rounded-full px-2 py-0.5 text-xs',
                    vaccine.timing === 'upcoming'
                        ? 'bg-info-soft'
                        : 'bg-destructive/10 text-destructive',
                )}
            >
                {describeDueDate(vaccine, getLocale())}
            </span>
        </li>
    );
}
