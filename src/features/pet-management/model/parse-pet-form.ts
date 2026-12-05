import type { BirthDateAccuracy, PetRegistration } from './pet-registration';
import type { PetSex } from './pet-summary';
import { type PetFieldErrors, validatePetForm } from './validate-pet-form';

/** Raw text of every field, keyed by field name. */
export type PetFormValues = Record<string, string>;

export type ParsedPetForm =
    | { isValid: true; registration: PetRegistration }
    | { isValid: false; errors: PetFieldErrors };

function readText(values: PetFormValues, field: string): string {
    return (values[field] ?? '').trim();
}

function readOptionalTexts(values: PetFormValues): Partial<PetRegistration> {
    const texts: Partial<PetRegistration> = {};

    for (const field of ['color', 'distinctiveMarks', 'microchip'] as const) {
        const text: string = readText(values, field);

        if (text !== '') {
            texts[field] = text;
        }
    }

    return texts;
}

function readSex(value: string): PetSex {
    return value === 'FEMALE' || value === 'MALE' ? value : 'UNKNOWN';
}

function readAccuracy(value: string): BirthDateAccuracy {
    return value === 'APPROXIMATE' ? 'APPROXIMATE' : 'EXACT';
}

/** Turns the form into a registration, or explains what is wrong. */
export function parsePetForm(values: PetFormValues, today: string): ParsedPetForm {
    const errors: PetFieldErrors = validatePetForm(values, today);
    const species: string = readText(values, 'species');

    // The species check is repeated to narrow its type.
    if (Object.keys(errors).length > 0 || (species !== 'DOG' && species !== 'CAT')) {
        return { isValid: false, errors };
    }

    return {
        isValid: true,
        registration: {
            name: readText(values, 'name'),
            species,
            // The backend offers no catalog of known breeds, so every breed is user provided.
            breed: { name: readText(values, 'breed'), kind: 'CUSTOM' },
            sex: readSex(readText(values, 'sex')),
            birthInformation: {
                date: readText(values, 'birthDate'),
                accuracy: readAccuracy(readText(values, 'birthAccuracy')),
            },
            ...readOptionalTexts(values),
        },
    };
}
