import { type ReactElement, useState } from 'react';

import { Card } from '@/shared/adogtame-care-ui/card/card';
import { m } from '@/shared/i18n/paraglide/messages.js';

import type { CreatedInvitation } from '../contracts/invitation.contract';
import { InvitationLink } from './invitation-link';
import { InviteForm } from './invite-form';

export function InviteCollaboratorCard({ petId }: { petId: string }): ReactElement {
    const [invitation, setInvitation] = useState<CreatedInvitation | null>(null);

    return (
        <Card>
            <Card.Header>
                <Card.Title>
                    <h3>{m.invitation_title()}</h3>
                </Card.Title>
                <Card.Description>{m.invitation_description()}</Card.Description>
            </Card.Header>
            <Card.Content className="flex flex-col gap-4">
                {/* A new form per invitation, so earlier errors do not linger. */}
                <InviteForm
                    key={`form-${invitation?.id ?? 'empty'}`}
                    petId={petId}
                    onInvited={setInvitation}
                />
                {invitation !== null && (
                    <InvitationLink
                        key={`link-${invitation.id}`}
                        invitation={invitation}
                        onCancelled={(): void => setInvitation(null)}
                    />
                )}
            </Card.Content>
        </Card>
    );
}
