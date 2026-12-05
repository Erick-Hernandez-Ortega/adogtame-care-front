import type { ReactElement } from 'react';

import { ChoiceGroup } from '@/shared/adogtame-care-ui/choice-group/choice-group';
import { m } from '@/shared/i18n/paraglide/messages.js';

import { TextField } from './text-field';

interface PetBirthFieldsProps {
    error: string | undefined;
    /** Latest selectable day. Unknown while rendering on the server. */
    maximumDate: string | undefined;
}

export function PetBirthFields({ error, maximumDate }: PetBirthFieldsProps): ReactElement {
    return (
        <>
            <TextField
                name="birthDate"
                type="date"
                label={m.pet_field_birth_date()}
                max={maximumDate}
                error={error}
            />
            <div className="flex flex-col gap-1.5">
                <ChoiceGroup
                    legend={m.pet_field_birth_accuracy()}
                    name="birthAccuracy"
                    defaultValue="EXACT"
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
