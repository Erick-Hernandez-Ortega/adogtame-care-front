import { Link } from '@tanstack/react-router';
import type { ReactElement } from 'react';

interface AuthSwitchProps {
    question: string;
    to: '/login' | '/register';
    action: string;
}

/** Invitation to go to the other access page. */
export function AuthSwitch({ question, to, action }: AuthSwitchProps): ReactElement {
    return (
        <p className="text-muted-foreground text-center text-sm">
            {question}{' '}
            <Link to={to} className="text-primary font-semibold hover:underline">
                {action}
            </Link>
        </p>
    );
}
