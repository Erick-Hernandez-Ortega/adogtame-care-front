import { Eye, EyeOff } from 'lucide-react';
import type { ReactElement } from 'react';

import { InputGroup } from '@/shared/adogtame-care-ui/input-group/input-group';
import { m } from '@/shared/i18n/paraglide/messages.js';

interface PasswordVisibilityButtonProps {
    isVisible: boolean;
    onToggle: () => void;
}

export function PasswordVisibilityButton(props: PasswordVisibilityButtonProps): ReactElement {
    return (
        <InputGroup.Addon align="inline-end">
            <InputGroup.Button
                size="icon-sm"
                aria-label={
                    props.isVisible ? m.identity_hide_password() : m.identity_show_password()
                }
                onClick={props.onToggle}
            >
                {props.isVisible ? <Eye aria-hidden="true" /> : <EyeOff aria-hidden="true" />}
            </InputGroup.Button>
        </InputGroup.Addon>
    );
}
