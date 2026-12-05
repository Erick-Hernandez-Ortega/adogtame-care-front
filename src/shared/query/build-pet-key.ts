import type { QueryKey } from '@tanstack/react-query';

/**
 * Every cached query about a pet starts alike, so a change can invalidate one part
 * of it, such as `buildPetKey(petId, 'care')`.
 */
export function buildPetKey(petId: string, ...parts: unknown[]): QueryKey {
    return ['pet', petId, ...parts];
}
