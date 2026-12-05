import type { PetRole } from '../types/pet.types';

/** A member as returned by `GET /pets/:petId/members`. */
export interface PetMemberRecord {
    membershipId: string;
    accountId: string;
    role: PetRole;
    email: string;
}
