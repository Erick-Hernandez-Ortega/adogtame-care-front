import type { FormEvent } from 'react';

import type { ApiAction } from '@/shared/api/types/api-action.types';
import type { ApiResult } from '@/shared/api/types/api-result.types';

import type { PetRegistration } from '../contracts/pet-requests.contract';

/** Raw text of every field, keyed by field name. */
export type PetFormValues = Record<string, string>;

export type ParsedPetForm =
    | { isValid: true; registration: PetRegistration }
    | { isValid: false; errors: PetFieldErrors };

export interface PetFieldErrors {
    name?: string;
    species?: string;
    breed?: string;
    birthDate?: string;
}

export interface PetFormOptions<Saved> {
    send: (pet: PetRegistration) => Promise<ApiResult<Saved>>;
    onSaved: (saved: Saved) => unknown;
}

export interface PetFormState extends Omit<ApiAction, 'run'> {
    fieldErrors: PetFieldErrors;
    handleSubmit: (event: FormEvent<HTMLFormElement>) => Promise<void>;
}
