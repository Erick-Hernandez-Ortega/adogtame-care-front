import type { ReactElement } from 'react';

import { Card } from '@/shared/adogtame-care-ui/card/card';
import { DetailList } from '@/shared/adogtame-care-ui/detail-list/detail-list';
import { formatCivilDate } from '@/shared/date/format-civil-date';
import { getCurrentUtcDate } from '@/shared/date/get-current-utc-date';
import { m } from '@/shared/i18n/paraglide/messages.js';
import { getLocale } from '@/shared/i18n/paraglide/runtime.js';

import type { PetDetail } from '../contracts/pet.contract';
import { getPetAge } from '../messages/get-pet-age';
import { getSexLabel } from '../messages/get-sex-label';
import { getSpeciesLabel } from '../messages/get-species-label';

/** Everything the backend knows about a pet. */
export function PetProfile({ pet }: { pet: PetDetail }): ReactElement {
    const date: string = formatCivilDate(pet.birthInformation.date, getLocale());

    return (
        <Card>
            <Card.Content>
                <DetailList
                    items={[
                        { label: m.pet_field_species(), value: getSpeciesLabel(pet.species) },
                        { label: m.pet_field_breed(), value: pet.breed.name },
                        { label: m.pet_field_sex(), value: getSexLabel(pet.sex) },
                        {
                            label: m.pet_age(),
                            value: getPetAge(pet.birthInformation, getCurrentUtcDate()),
                        },
                        {
                            label: m.pet_field_birth_date(),
                            value:
                                pet.birthInformation.accuracy === 'APPROXIMATE'
                                    ? m.pet_birth_approximate_date({ date })
                                    : date,
                        },
                        { label: m.pet_field_color(), value: pet.color },
                        { label: m.pet_field_marks(), value: pet.distinctiveMarks },
                        { label: m.pet_field_microchip(), value: pet.microchip },
                    ]}
                />
            </Card.Content>
        </Card>
    );
}
