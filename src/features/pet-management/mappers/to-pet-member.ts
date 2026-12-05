import type { PetMemberRecord } from '../contracts/pet-member.contract';
import type { PetMember } from '../types/pet-member.types';

/** Replaces the account of a membership with whether it is the one of the session. */
export function toPetMember(
    { accountId, ...member }: PetMemberRecord,
    currentAccountId: string | undefined,
): PetMember {
    return { ...member, isCurrentAccount: accountId === currentAccountId };
}
