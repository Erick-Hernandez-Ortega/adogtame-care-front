import type { ReactElement } from 'react';

import { ChoiceGroup } from '@/shared/adogtame-care-ui/choice-group/choice-group';
import { TextField } from '@/shared/adogtame-care-ui/text-field/text-field';
import { m } from '@/shared/i18n/paraglide/messages.js';
import type { PetFormValues } from '../model/parse-pet-form';
import { PET_TEXT_MAXIMUM_LENGTH } from '../model/pet-registration';
import type { PetFieldErrors } from '../model/validate-pet-form';

interface PetIdentityFieldsProps {
    errors: PetFieldErrors;
    defaults: PetFormValues;
}

export function PetIdentityFields({ errors, defaults }: PetIdentityFieldsProps): ReactElement {
    return (
        <>
            <TextField
                name="name"
                label={m.pet_field_name()}
                maxLength={PET_TEXT_MAXIMUM_LENGTH}
                autoComplete="off"
                defaultValue={defaults.name}
                error={errors.name}
            />
            <ChoiceGroup
                legend={m.pet_field_species()}
                name="species"
                defaultValue={defaults.species}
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
                defaultValue={defaults.breed}
                error={errors.breed}
            />
            <ChoiceGroup
                legend={m.pet_field_sex()}
                name="sex"
                defaultValue={defaults.sex ?? 'UNKNOWN'}
                options={[
                    { value: 'FEMALE', label: m.pet_sex_female() },
                    { value: 'MALE', label: m.pet_sex_male() },
                    { value: 'UNKNOWN', label: m.pet_sex_unknown() },
                ]}
            />
        </>
    );
}
