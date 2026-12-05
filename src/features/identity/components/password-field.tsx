import { Lock } from 'lucide-react';
import { type ChangeEvent, type ReactElement, useState } from 'react';

import { FieldError } from '@/shared/adogtame-care-ui/field-error/field-error';
import { InputGroup } from '@/shared/adogtame-care-ui/input-group/input-group';
import { Label } from '@/shared/adogtame-care-ui/label/label';
import { m } from '@/shared/i18n/paraglide/messages.js';

import { PASSWORD_MAXIMUM_LENGTH } from '../constants/credentials.constants';
import { PasswordVisibilityButton } from './password-visibility-button';

interface PasswordFieldProps {
    error: string | undefined;
    /** Marks the field invalid when the hint already explains the problem. */
    isInvalid?: boolean;
    autoComplete: 'current-password' | 'new-password';
    /** Id of an element that explains what the field expects. */
    hintId?: string;
    onValueChange?: (value: string) => void;
}

export function PasswordField(props: PasswordFieldProps): ReactElement {
    const [isVisible, setIsVisible] = useState<boolean>(false);
    const errorId: string | undefined = props.error === undefined ? undefined : 'password-error';
    const describedBy: string = [errorId, props.hintId].filter(Boolean).join(' ');

    return (
        <div className="flex flex-col gap-1.5">
            <Label htmlFor="password" className="sr-only">
                {m.identity_password_label()}
            </Label>
            <InputGroup className="h-13">
                <InputGroup.Addon>
                    <Lock aria-hidden="true" className="size-5" />
                </InputGroup.Addon>
                <InputGroup.Input
                    id="password"
                    name="password"
                    type={isVisible ? 'text' : 'password'}
                    autoComplete={props.autoComplete}
                    maxLength={PASSWORD_MAXIMUM_LENGTH}
                    placeholder={m.identity_password_label()}
                    aria-invalid={props.isInvalid === true || props.error !== undefined}
                    aria-describedby={describedBy || undefined}
                    onChange={(event: ChangeEvent<HTMLInputElement>): void =>
                        props.onValueChange?.(event.target.value)
                    }
                />
                <PasswordVisibilityButton
                    isVisible={isVisible}
                    onToggle={(): void => setIsVisible(!isVisible)}
                />
            </InputGroup>
            <FieldError id="password-error" message={props.error} />
        </div>
    );
}
