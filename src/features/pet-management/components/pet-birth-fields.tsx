import type { ReactElement } from 'react';

import { ChoiceGroup } from '@/shared/adogtame-care-ui/choice-group/choice-group';
import { TextField } from '@/shared/adogtame-care-ui/text-field/text-field';
import { m } from '@/shared/i18n/paraglide/messages.js';
import type { PetFormValues } from '../model/parse-pet-form';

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
            <TextField
                name="birthDate"
                type="date"
                label={m.pet_field_birth_date()}
                max={maximumDate}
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
