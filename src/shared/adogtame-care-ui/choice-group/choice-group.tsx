import type { ReactElement } from 'react';

import { FieldError } from '@/shared/adogtame-care-ui/field-error/field-error';

export interface Choice {
    value: string;
    label: string;
}

/** Props of `ChoiceGroup`. */
export interface ChoiceGroupProps {
    /** Visible name of the group. */
    legend: string;
    /** Field name used in form submission. */
    name: string;
    options: Choice[];
    /** Value selected at first (uncontrolled). */
    defaultValue?: string;
    /** Values selected at first, when several can be chosen. */
    defaultValues?: string[];
    /**
     * Allows choosing several options, with checkboxes.
     * @default false
     */
    isMultiple?: boolean;
    /** Called with the option the user just chose. */
    onValueChange?: (value: string) => void;
    /** Translated problem of the selection. */
    error?: string;
}

/**
 * Selection among a few visible options, built on native radio buttons or checkboxes.
 *
 * @example
 * <ChoiceGroup legend={m.pet_field_species()} name="species" options={species} />
 */
export function ChoiceGroup(props: ChoiceGroupProps): ReactElement {
    const errorId: string = `${props.name}-error`;

    return (
        <fieldset
            className="flex flex-col gap-1.5"
            aria-describedby={props.error === undefined ? undefined : errorId}
        >
            <legend className="mb-1.5 text-sm font-medium">{props.legend}</legend>
            <div className="flex flex-wrap gap-2">
                {props.options.map(
                    (option: Choice): ReactElement => (
                        <label
                            key={option.value}
                            className="bg-card has-checked:border-primary has-checked:bg-secondary has-checked:text-secondary-foreground has-focus-visible:ring-ring flex h-11 cursor-pointer items-center rounded-xl border px-5 text-sm font-medium has-focus-visible:ring-2"
                        >
                            <input
                                type={props.isMultiple ? 'checkbox' : 'radio'}
                                name={props.name}
                                value={option.value}
                                defaultChecked={
                                    option.value === props.defaultValue ||
                                    props.defaultValues?.includes(option.value)
                                }
                                onChange={(): void => props.onValueChange?.(option.value)}
                                className="sr-only"
                            />
                            {option.label}
                        </label>
                    ),
                )}
            </div>
            <FieldError id={errorId} message={props.error} />
        </fieldset>
    );
}
