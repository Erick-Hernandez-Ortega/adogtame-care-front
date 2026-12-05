import { Eye, EyeOff, Lock } from 'lucide-react';
import { type ReactElement, useState } from 'react';

import { InputGroup } from '@/shared/adogtame-care-ui/input-group/input-group';
import { Label } from '@/shared/adogtame-care-ui/label/label';
import { m } from '@/shared/i18n/paraglide/messages.js';

import { PASSWORD_MAXIMUM_LENGTH } from '../model/login-credentials';
import { FieldError } from './field-error';

interface PasswordFieldProps {
    error: string | undefined;
}

export function PasswordField({ error }: PasswordFieldProps): ReactElement {
    const [isVisible, setIsVisible] = useState<boolean>(false);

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
                    autoComplete="current-password"
                    maxLength={PASSWORD_MAXIMUM_LENGTH}
                    placeholder={m.identity_password_label()}
                    aria-invalid={error !== undefined}
                    aria-describedby={error === undefined ? undefined : 'password-error'}
                />
                <InputGroup.Addon align="inline-end">
                    <InputGroup.Button
                        size="icon-sm"
                        aria-label={
                            isVisible ? m.identity_hide_password() : m.identity_show_password()
                        }
                        onClick={(): void => setIsVisible(!isVisible)}
                    >
                        {isVisible ? <Eye aria-hidden="true" /> : <EyeOff aria-hidden="true" />}
                    </InputGroup.Button>
                </InputGroup.Addon>
            </InputGroup>
            <FieldError id="password-error" message={error} />
        </div>
    );
}
