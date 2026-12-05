import type { PetProfileUpdate } from './pet-requests.contract';

export interface PetUpdateRequest {
    petId: string;
    profile: PetProfileUpdate;
}

export interface PetTarget {
    petId: string;
}

export interface PetStatusChange extends PetTarget {
    action: 'archive' | 'restore';
}

export interface PetMemberChange extends PetTarget {
    membershipId: string;
    action: 'promote' | 'remove';
}

export interface InvitationRequest extends PetTarget {
    email: string;
}

export interface InvitationAnswer {
    invitationId: string;
    action: 'accept' | 'reject' | 'cancel';
}
