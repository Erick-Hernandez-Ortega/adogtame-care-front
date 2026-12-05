import type { ReactElement } from 'react';

import { Button } from '@/shared/adogtame-care-ui/button/button';
import { m } from '@/shared/i18n/paraglide/messages.js';

interface FormButtonsProps {
    submitLabel: string;
    isReady: boolean;
    isPending: boolean;
    onCancel: () => void;
}

export function FormButtons(props: FormButtonsProps): ReactElement {
    return (
        <div className="flex flex-col-reverse gap-3 sm:flex-row sm:justify-end">
            <Button variant="outline" onClick={props.onCancel}>
                {m.cancel()}
            </Button>
            <Button type="submit" disabled={!props.isReady || props.isPending}>
                {props.isPending ? m.saving() : props.submitLabel}
            </Button>
        </div>
    );
}
