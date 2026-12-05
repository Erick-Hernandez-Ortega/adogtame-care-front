import { Link } from '@tanstack/react-router';
import type { ReactElement } from 'react';

import { toAccessSearch } from '../mappers/to-return-path';

interface AuthSwitchProps {
    question: string;
    to: '/login' | '/register';
    action: string;
    returnPath: string | undefined;
}

/** Invitation to go to the other access page. */
export function AuthSwitch({ question, to, action, returnPath }: AuthSwitchProps): ReactElement {
    return (
        <p className="text-muted-foreground text-center text-sm">
            {question}{' '}
            <Link
                to={to}
                search={toAccessSearch(returnPath)}
                className="text-primary font-semibold hover:underline"
            >
                {action}
            </Link>
        </p>
    );
}
