import type { HttpMethod } from '@/shared/api/types/api-client.types';

export interface PetChange {
    path: string;
    method: HttpMethod;
}
