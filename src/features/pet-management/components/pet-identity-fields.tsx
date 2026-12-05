import type { ReactElement } from 'react';

import { ChoiceGroup } from '@/shared/adogtame-care-ui/choice-group/choice-group';
import { m } from '@/shared/i18n/paraglide/messages.js';

import { PET_TEXT_MAXIMUM_LENGTH } from '../model/pet-registration';
import type { PetFieldErrors } from '../model/validate-pet-form';
import { TextField } from './text-field';

interface PetIdentityFieldsProps {
    errors: PetFieldErrors;
}

export function PetIdentityFields({ errors }: PetIdentityFieldsProps): ReactElement {
    return (
        <>
            <TextField
                name="name"
                label={m.pet_field_name()}
                maxLength={PET_TEXT_MAXIMUM_LENGTH}
                autoComplete="off"
                error={errors.name}
            />
            <ChoiceGroup
                legend={m.pet_field_species()}
                name="species"
                options={[
                    { value: 'DOG', label: m.pet_species_dog() },
                    { value: 'CAT', label: m.pet_species_cat() },
                ]}
                error={errors.species}
            />
            <TextField
                name="breed"
                label={m.pet_field_breed()}
                placeholder={m.pet_field_breed_hint()}
                maxLength={PET_TEXT_MAXIMUM_LENGTH}
                error={errors.breed}
            />
            <ChoiceGroup
                legend={m.pet_field_sex()}
                name="sex"
                defaultValue="UNKNOWN"
                options={[
                    { value: 'FEMALE', label: m.pet_sex_female() },
                    { value: 'MALE', label: m.pet_sex_male() },
                    { value: 'UNKNOWN', label: m.pet_sex_unknown() },
                ]}
            />
        </>
    );
}
