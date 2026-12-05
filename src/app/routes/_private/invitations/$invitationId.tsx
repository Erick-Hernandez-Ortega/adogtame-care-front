import { createFileRoute, notFound } from '@tanstack/react-router';
import type { ReactElement } from 'react';

import { InvitationPage } from '@/features/pet-management/components/invitation-page';
import { invitationIdSchema } from '@/features/pet-management/schemas/invitation.schema';
import { m } from '@/shared/i18n/paraglide/messages.js';

export const Route = createFileRoute('/_private/invitations/$invitationId')({
    beforeLoad: ({ params }: { params: { invitationId: string } }): void => {
        if (!invitationIdSchema.safeParse(params.invitationId).success) {
            throw notFound();
        }
    },
    head: () => ({ meta: [{ title: m.invitation_meta_title() }] }),
    component: InvitationRoute,
});

function InvitationRoute(): ReactElement {
    const { invitationId }: { invitationId: string } = Route.useParams();

    return <InvitationPage key={invitationId} invitationId={invitationId} />;
}
