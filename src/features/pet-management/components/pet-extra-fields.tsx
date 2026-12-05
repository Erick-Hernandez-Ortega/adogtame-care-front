import type { ReactElement } from 'react';

import { Label } from '@/shared/adogtame-care-ui/label/label';
import { Textarea } from '@/shared/adogtame-care-ui/textarea/textarea';
import { m } from '@/shared/i18n/paraglide/messages.js';

import {
    DISTINCTIVE_MARKS_MAXIMUM_LENGTH,
    PET_TEXT_MAXIMUM_LENGTH,
} from '../model/pet-registration';
import { TextField } from './text-field';

function optionalLabel(label: string): string {
    return m.optional_field({ label });
}

export function PetExtraFields(): ReactElement {
    return (
        <>
            <TextField
                name="color"
                label={optionalLabel(m.pet_field_color())}
                maxLength={PET_TEXT_MAXIMUM_LENGTH}
            />
            <div className="flex flex-col gap-1.5">
                <Label htmlFor="distinctiveMarks">{optionalLabel(m.pet_field_marks())}</Label>
                <Textarea
                    id="distinctiveMarks"
                    name="distinctiveMarks"
                    rows={3}
                    maxLength={DISTINCTIVE_MARKS_MAXIMUM_LENGTH}
                />
            </div>
            <TextField
                name="microchip"
                label={optionalLabel(m.pet_field_microchip())}
                maxLength={PET_TEXT_MAXIMUM_LENGTH}
                autoComplete="off"
            />
        </>
    );
}
