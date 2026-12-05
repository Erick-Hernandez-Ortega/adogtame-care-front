import { m } from '@/shared/i18n/paraglide/messages.js';

export interface PetFieldErrors {
    name?: string;
    species?: string;
    breed?: string;
    birthDate?: string;
}

function isBlank(value: string | undefined): boolean {
    return (value ?? '').trim() === '';
}

function validateBirthDate(date: string | undefined, today: string): string | undefined {
    if (date === undefined || isBlank(date)) {
        return m.pet_error_birth_date();
    }

    // Civil dates in `YYYY-MM-DD` compare correctly as text.
    return date > today ? m.pet_error_birth_future() : undefined;
}

/** Early feedback only. Errors follow the order of the form. */
export function validatePetForm(values: Record<string, string>, today: string): PetFieldErrors {
    const errors: PetFieldErrors = {};

    if (isBlank(values.name)) {
        errors.name = m.pet_error_name();
    }

    if (values.species !== 'DOG' && values.species !== 'CAT') {
        errors.species = m.pet_error_species();
    }

    if (isBlank(values.breed)) {
        errors.breed = m.pet_error_breed();
    }

    const birthDateError: string | undefined = validateBirthDate(values.birthDate, today);

    if (birthDateError !== undefined) {
        errors.birthDate = birthDateError;
    }

    return errors;
}
