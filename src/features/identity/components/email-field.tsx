import { Mail } from 'lucide-react';
import type { ReactElement } from 'react';

import { FieldError } from '@/shared/adogtame-care-ui/field-error/field-error';
import { InputGroup } from '@/shared/adogtame-care-ui/input-group/input-group';
import { Label } from '@/shared/adogtame-care-ui/label/label';
import { m } from '@/shared/i18n/paraglide/messages.js';

import { EMAIL_MAXIMUM_LENGTH } from '../constants/credentials.constants';

interface EmailFieldProps {
    error: string | undefined;
}

export function EmailField({ error }: EmailFieldProps): ReactElement {
    return (
        <div className="flex flex-col gap-1.5">
            <Label htmlFor="email" className="sr-only">
                {m.identity_email_label()}
            </Label>
            <InputGroup className="h-13">
                <InputGroup.Addon>
                    <Mail aria-hidden="true" className="size-5" />
                </InputGroup.Addon>
                <InputGroup.Input
                    id="email"
                    name="email"
                    type="email"
                    autoComplete="email"
                    maxLength={EMAIL_MAXIMUM_LENGTH}
                    placeholder={m.identity_email_label()}
                    aria-invalid={error !== undefined}
                    aria-describedby={error === undefined ? undefined : 'email-error'}
                />
            </InputGroup>
            <FieldError id="email-error" message={error} />
        </div>
    );
}
