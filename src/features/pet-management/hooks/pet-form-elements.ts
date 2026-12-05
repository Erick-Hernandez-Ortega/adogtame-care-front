import type { PetFormValues } from '../model/parse-pet-form';
import type { PetFieldErrors } from '../model/validate-pet-form';

export function readFormValues(form: HTMLFormElement): PetFormValues {
    const values: PetFormValues = {};

    for (const [field, value] of new FormData(form)) {
        values[field] = String(value);
    }

    return values;
}

export function focusFirstInvalidField(form: HTMLFormElement, errors: PetFieldErrors): void {
    const field: string | undefined = Object.keys(errors)[0];

    // Fields with a custom control keep their value in a hidden input.
    const control: HTMLElement | null =
        form.querySelector<HTMLElement>(`[data-field="${field}"]`) ??
        form.querySelector<HTMLElement>(`[name="${field}"]`);

    control?.focus();
}
