import type { PetDetail } from '../contracts/pet.contract';

/** Only owners of an active pet may change it. */
export function canManagePet(pet: Pick<PetDetail, 'role' | 'status'>): boolean {
    return pet.role === 'OWNER' && pet.status === 'ACTIVE';
}
