import type { ReactElement } from 'react';

import { m } from '@/shared/i18n/paraglide/messages.js';

import type { PetSummary } from '../contracts/pet.contract';
import type { PetMember } from '../types/pet-member.types';
import { canManagePet } from '../utils/can-manage-pet';
import { LeavePetAction } from './leave-pet-action';
import { MemberActions } from './member-actions';

interface MemberRowProps {
    pet: PetSummary;
    member: PetMember;
}

export function MemberRow({ pet, member }: MemberRowProps): ReactElement {
    return (
        <li className="flex flex-col gap-3 py-4 first:pt-0 last:pb-0 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex min-w-0 flex-col">
                <span className="text-sm font-medium break-all">
                    {member.email}
                    {member.isCurrentAccount && ` ${m.member_you()}`}
                </span>
                <span className="text-muted-foreground text-xs">
                    {member.role === 'OWNER' ? m.pet_role_owner() : m.pet_role_collaborator()}
                </span>
            </div>
            {member.isCurrentAccount && <LeavePetAction pet={pet} />}
            {!member.isCurrentAccount && canManagePet(pet) && (
                <MemberActions petId={pet.id} member={member} />
            )}
        </li>
    );
}
