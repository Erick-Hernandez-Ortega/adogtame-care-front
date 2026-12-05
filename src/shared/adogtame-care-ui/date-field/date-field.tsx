import { CalendarDays } from 'lucide-react';
import { type ReactElement, useState } from 'react';

import { Button } from '@/shared/adogtame-care-ui/button/button';
import { buttonVariants } from '@/shared/adogtame-care-ui/button/button-variants';
import { FieldError } from '@/shared/adogtame-care-ui/field-error/field-error';
import { Label } from '@/shared/adogtame-care-ui/label/label';
import { Popover } from '@/shared/adogtame-care-ui/popover/popover';
import { formatCivilDate } from '@/shared/date/format-civil-date';
import { m } from '@/shared/i18n/paraglide/messages.js';
import { getLocale } from '@/shared/i18n/paraglide/runtime.js';
import { cn } from '@/shared/lib/utils';

import { DatePickerCalendar } from './date-picker-calendar';

/** Props of `DateField`. */
export interface DateFieldProps {
    /** Name submitted with the form, as `YYYY-MM-DD`. Also used as the id. */
    name: string;
    /** Visible label. */
    label: string;
    /** Initial `YYYY-MM-DD` value. */
    defaultValue?: string | undefined;
    /** Latest selectable day, as `YYYY-MM-DD`. */
    maximumDate?: string | undefined;
    /** Translated problem of the value. */
    error?: string | undefined;
    /**
     * Offers to remove the chosen date.
     * @default false
     */
    isClearable?: boolean;
}

const TRIGGER_CLASSES: string =
    'bg-card border-input text-foreground hover:bg-card hover:text-foreground h-11 w-full justify-between rounded-xl px-4 font-sans text-base font-normal md:text-sm aria-invalid:border-destructive';

/**
 * Date chosen from a calendar, submitted with its form.
 *
 * @example
 * <DateField name="birthDate" label={m.pet_field_birth_date()} maximumDate={today} />
 */
export function DateField(props: DateFieldProps): ReactElement {
    const [value, setValue] = useState<string>(props.defaultValue ?? '');
    const [isOpen, setIsOpen] = useState<boolean>(false);

    function choose(next: string): void {
        setValue(next);
        setIsOpen(false);
    }

    return (
        <div className="flex flex-col gap-1.5">
            <Label id={`${props.name}-label`} htmlFor={props.name}>
                {props.label}
            </Label>
            <input type="hidden" name={props.name} value={value} />
            <Popover open={isOpen} onOpenChange={setIsOpen}>
                <Popover.Trigger
                    id={props.name}
                    data-field={props.name}
                    type="button"
                    aria-labelledby={`${props.name}-label ${props.name}-value`}
                    aria-invalid={props.error !== undefined}
                    aria-describedby={props.error === undefined ? undefined : `${props.name}-error`}
                    className={cn(buttonVariants({ variant: 'outline' }), TRIGGER_CLASSES)}
                >
                    <span id={`${props.name}-value`} className={cn(!value && 'opacity-60')}>
                        {value ? formatCivilDate(value, getLocale()) : m.pick_date()}
                    </span>
                    <CalendarDays aria-hidden="true" className="text-primary" />
                </Popover.Trigger>
                <Popover.Content align="start" className="w-auto">
                    <DatePickerCalendar
                        value={value}
                        maximumDate={props.maximumDate}
                        onSelect={choose}
                    />
                    {props.isClearable && value !== '' && (
                        <Button variant="ghost" size="sm" onClick={(): void => choose('')}>
                            {m.clear_date()}
                        </Button>
                    )}
                </Popover.Content>
            </Popover>
            <FieldError id={`${props.name}-error`} message={props.error} />
        </div>
    );
}
