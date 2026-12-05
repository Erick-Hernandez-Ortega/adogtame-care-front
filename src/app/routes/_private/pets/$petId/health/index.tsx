import { createFileRoute, redirect } from '@tanstack/react-router';

export const Route = createFileRoute('/_private/pets/$petId/health/')({
    beforeLoad: ({ params }: { params: { petId: string } }): never => {
        throw redirect({
            to: '/pets/$petId/health/$kind',
            params: { petId: params.petId, kind: 'weight' },
            replace: true,
        });
    },
});
