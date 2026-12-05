import { type ReactElement, useState } from 'react';

import { Button, type ButtonProps } from '@/shared/adogtame-care-ui/button/button';
import { m } from '@/shared/i18n/paraglide/messages.js';

/** Props of `ConfirmButton`. */
export interface ConfirmButtonProps {
    /** Text of the action. */
    label: string;
    /** Consequence to accept before it runs. */
    question: string;
    onConfirm: () => unknown;
    /**
     * Blocks user interaction.
     * @default false
     */
    disabled?: boolean;
    /**
     * Look of the first button.
     * @default 'outline'
     */
    variant?: ButtonProps['variant'];
    /**
     * Size of every button.
     * @default 'sm'
     */
    size?: ButtonProps['size'];
}

/**
 * Button for actions worth a second thought: it asks before running them.
 *
 * @example
 * <ConfirmButton label={m.remove()} question={m.remove_question()} onConfirm={remove} />
 */
export function ConfirmButton(props: ConfirmButtonProps): ReactElement {
    const [isAsking, setIsAsking] = useState<boolean>(false);
    const size: ButtonProps['size'] = props.size ?? 'sm';

    if (!isAsking) {
        return (
            <Button
                variant={props.variant ?? 'outline'}
                size={size}
                disabled={props.disabled ?? false}
                onClick={(): void => setIsAsking(true)}
            >
                {props.label}
            </Button>
        );
    }

    return (
        <fieldset className="flex flex-wrap items-center gap-2">
            <legend className="mb-2 text-sm">{props.question}</legend>
            <Button
                size={size}
                autoFocus={true}
                onClick={(): void => {
                    setIsAsking(false);
                    props.onConfirm();
                }}
            >
                {m.confirm()}
            </Button>
            <Button variant="ghost" size={size} onClick={(): void => setIsAsking(false)}>
                {m.cancel()}
            </Button>
        </fieldset>
    );
}
