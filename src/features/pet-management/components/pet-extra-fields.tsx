import type { ReactElement } from 'react';

import { Label } from '@/shared/adogtame-care-ui/label/label';
import { TextField } from '@/shared/adogtame-care-ui/text-field/text-field';
import { Textarea } from '@/shared/adogtame-care-ui/textarea/textarea';
import { m } from '@/shared/i18n/paraglide/messages.js';

import {
    DISTINCTIVE_MARKS_MAXIMUM_LENGTH,
    PET_TEXT_MAXIMUM_LENGTH,
} from '../constants/pet.constants';
import type { PetFormValues } from '../types/pet-form.types';

function optionalLabel(label: string): string {
    return m.optional_field({ label });
}

export function PetExtraFields({ defaults }: { defaults: PetFormValues }): ReactElement {
    return (
        <>
            <TextField
                name="color"
                defaultValue={defaults.color}
                label={optionalLabel(m.pet_field_color())}
                maxLength={PET_TEXT_MAXIMUM_LENGTH}
            />
            <div className="flex flex-col gap-1.5">
                <Label htmlFor="distinctiveMarks">{optionalLabel(m.pet_field_marks())}</Label>
                <Textarea
                    id="distinctiveMarks"
                    name="distinctiveMarks"
                    rows={3}
                    defaultValue={defaults.distinctiveMarks}
                    maxLength={DISTINCTIVE_MARKS_MAXIMUM_LENGTH}
                />
            </div>
            <TextField
                name="microchip"
                defaultValue={defaults.microchip}
                label={optionalLabel(m.pet_field_microchip())}
                maxLength={PET_TEXT_MAXIMUM_LENGTH}
                autoComplete="off"
            />
        </>
    );
}
