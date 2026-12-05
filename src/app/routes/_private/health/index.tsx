import { createFileRoute, redirect } from '@tanstack/react-router';

export const Route = createFileRoute('/_private/health/')({
    beforeLoad: (): never => {
        throw redirect({ to: '/health/$kind', params: { kind: 'vaccinations' }, replace: true });
    },
});
