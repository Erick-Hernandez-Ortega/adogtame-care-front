import type { ReactElement } from 'react';

import { Card } from '@/shared/adogtame-care-ui/card/card';
import { LoadError } from '@/shared/adogtame-care-ui/load-error/load-error';
import type { ApiResult } from '@/shared/api/types/api-result.types';
import { m } from '@/shared/i18n/paraglide/messages.js';

import type { PetSummary } from '../contracts/pet.contract';
import type { PetMember } from '../types/pet-member.types';
import { canManagePet } from '../utils/can-manage-pet';
import { InviteCollaboratorCard } from './invite-collaborator-card';
import { MemberRow } from './member-row';

interface PetMembersPageProps {
    pet: PetSummary;
    members: ApiResult<PetMember[]>;
}

export function PetMembersPage({ pet, members }: PetMembersPageProps): ReactElement {
    return (
        <section aria-labelledby="members-title" className="flex flex-col gap-4">
            <h2 id="members-title" className="text-xl font-semibold">
                {m.members_title()}
            </h2>
            {members.isSuccessful ? (
                <Card>
                    <Card.Content>
                        <ul className="divide-y">
                            {members.data.map(
                                (member: PetMember): ReactElement => (
                                    <MemberRow
                                        key={member.membershipId}
                                        pet={pet}
                                        member={member}
                                    />
                                ),
                            )}
                        </ul>
                    </Card.Content>
                </Card>
            ) : (
                <LoadError errorCode={members.errorCode} />
            )}
            {canManagePet(pet) && <InviteCollaboratorCard petId={pet.id} />}
        </section>
    );
}
