import type { ReactElement } from 'react';

import { Card } from '@/shared/adogtame-care-ui/card/card';
import { LoadError } from '@/shared/adogtame-care-ui/load-error/load-error';
import type { ApiResult } from '@/shared/api/types/api-result.types';
import { m } from '@/shared/i18n/paraglide/messages.js';

import { UPCOMING_VACCINE_DAYS } from '../constants/vaccine.constants';
import type { HealthPet, UpcomingVaccine } from '../types/upcoming-vaccine.types';
import { UpcomingVaccineItem } from './upcoming-vaccine-item';

interface UpcomingVaccinesSectionProps {
    vaccines: ApiResult<UpcomingVaccine[]>;
    pets: HealthPet[];
}

/** Next doses that are late or close, across the pets of the account. */
export function UpcomingVaccinesSection(props: UpcomingVaccinesSectionProps): ReactElement {
    const { vaccines, pets }: UpcomingVaccinesSectionProps = props;

    return (
        <section aria-labelledby="vaccines-title" className="flex max-w-2xl flex-col gap-4">
            <h2 id="vaccines-title" className="text-xl font-semibold">
                {m.vaccine_upcoming_title()}
            </h2>
            {!vaccines.isSuccessful && <LoadError errorCode={vaccines.errorCode} />}
            {vaccines.isSuccessful && vaccines.data.length === 0 && (
                <p className="bg-card text-muted-foreground rounded-2xl border p-8 text-center text-sm">
                    {m.vaccine_upcoming_none({ days: UPCOMING_VACCINE_DAYS })}
                </p>
            )}
            {vaccines.isSuccessful && vaccines.data.length > 0 && (
                <Card>
                    <Card.Content>
                        <ul className="divide-y">
                            {vaccines.data.map(
                                (vaccine: UpcomingVaccine): ReactElement => (
                                    <UpcomingVaccineItem
                                        key={vaccine.recordId}
                                        vaccine={vaccine}
                                        petName={
                                            pets.find((pet): boolean => pet.id === vaccine.petId)
                                                ?.name
                                        }
                                    />
                                ),
                            )}
                        </ul>
                    </Card.Content>
                </Card>
            )}
        </section>
    );
}
