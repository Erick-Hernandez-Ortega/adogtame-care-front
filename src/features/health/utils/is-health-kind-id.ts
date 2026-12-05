import { HEALTH_KINDS } from '../definitions/health-kinds';
import type { HealthKindId } from '../types/record-kind.types';

export function isHealthKindId(value: string): value is HealthKindId {
    return Object.hasOwn(HEALTH_KINDS, value);
}
