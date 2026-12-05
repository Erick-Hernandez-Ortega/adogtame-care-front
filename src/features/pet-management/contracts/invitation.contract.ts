export interface CreatedInvitation {
    id: string;
    email: string;
    expiresAt: string;
}

/** The invitation after accepting, rejecting or cancelling it. */
export interface AnsweredInvitation {
    petId: string;
}
