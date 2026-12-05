import type { ReactElement } from 'react';

import { ChoiceGroup } from '@/shared/adogtame-care-ui/choice-group/choice-group';
import { DateField } from '@/shared/adogtame-care-ui/date-field/date-field';
import { m } from '@/shared/i18n/paraglide/messages.js';

import type { PetFormValues } from '../types/pet-form.types';

interface PetBirthFieldsProps {
    error: string | undefined;
    /** Latest selectable day. Unknown while rendering on the server. */
    maximumDate: string | undefined;
    defaults: PetFormValues;
}

export function PetBirthFields({
    error,
    maximumDate,
    defaults,
}: PetBirthFieldsProps): ReactElement {
    return (
        <>
            <DateField
                name="birthDate"
                label={m.pet_field_birth_date()}
                maximumDate={maximumDate}
                defaultValue={defaults.birthDate}
                error={error}
            />
            <div className="flex flex-col gap-1.5">
                <ChoiceGroup
                    legend={m.pet_field_birth_accuracy()}
                    name="birthAccuracy"
                    defaultValue={defaults.birthAccuracy ?? 'EXACT'}
                    options={[
                        { value: 'EXACT', label: m.pet_birth_exact() },
                        { value: 'APPROXIMATE', label: m.pet_birth_approximate() },
                    ]}
                />
                <p className="text-muted-foreground text-sm">{m.pet_birth_hint()}</p>
            </div>
        </>
    );
}
