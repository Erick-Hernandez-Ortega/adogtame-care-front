/** Raw text of every field of a form, keyed by field name. */
export function readFormValues(form: HTMLFormElement): Record<string, string> {
    const values: Record<string, string> = {};

    for (const [field, value] of new FormData(form)) {
        values[field] = String(value);
    }

    return values;
}

/** Moves to the first field with an error. `errors` follow the order of the form. */
export function focusFirstInvalidField(form: HTMLFormElement, errors: object): void {
    const field: string | undefined = Object.keys(errors)[0];
    // Fields with a custom control keep their value in a hidden input.
    const control: HTMLElement | null =
        form.querySelector<HTMLElement>(`[data-field="${field}"]`) ??
        form.querySelector<HTMLElement>(`[name="${field}"]`);

    control?.focus();
}
