import { beforeEach, describe, expect, it } from 'vitest';

import { type Locale, overwriteGetLocale } from '@/shared/i18n/paraglide/runtime.js';

import { petRegistrationSchema } from '../schemas/pet-registration.schema';
import type { PetFormValues } from '../types/pet-form.types';
import { parsePetForm } from './parse-pet-form';

const TODAY: string = '2026-12-05';

const COMPLETE: PetFormValues = {
    name: ' Luna ',
    species: 'DOG',
    breed: 'Golden Retriever',
    sex: 'FEMALE',
    birthDate: '2023-03-15',
    birthAccuracy: 'APPROXIMATE',
    color: '  ',
    distinctiveMarks: '',
    microchip: '985',
};

describe('parsePetForm', (): void => {
    beforeEach((): void => {
        overwriteGetLocale((): Locale => 'en');
    });

    it('builds a registration without the empty optional fields', (): void => {
        const registration: unknown = {
            name: 'Luna',
            species: 'DOG',
            breed: { name: 'Golden Retriever', kind: 'CUSTOM' },
            sex: 'FEMALE',
            birthInformation: { date: '2023-03-15', accuracy: 'APPROXIMATE' },
            microchip: '985',
        };

        expect(parsePetForm(COMPLETE, TODAY)).toEqual({ isValid: true, registration });
        expect(petRegistrationSchema.safeParse(registration).success).toBe(true);
    });

    it('lists the missing fields in form order', (): void => {
        const result: ReturnType<typeof parsePetForm> = parsePetForm({}, TODAY);

        expect(result.isValid ? [] : Object.keys(result.errors)).toEqual([
            'name',
            'species',
            'breed',
            'birthDate',
        ]);
    });

    it('rejects a birth date in the future and accepts today', (): void => {
        expect(parsePetForm({ ...COMPLETE, birthDate: '2026-12-06' }, TODAY)).toEqual({
            isValid: false,
            errors: { birthDate: 'The date cannot be in the future.' },
        });
        expect(parsePetForm({ ...COMPLETE, birthDate: TODAY }, TODAY).isValid).toBe(true);
    });
});
