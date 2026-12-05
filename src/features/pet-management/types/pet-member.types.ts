import type { PetRole } from './pet.types';

export interface PetMember {
    membershipId: string;
    role: PetRole;
    email: string;
    /** Whether the membership belongs to the account of the session. */
    isCurrentAccount: boolean;
}
