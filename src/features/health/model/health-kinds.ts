import { ALLERGY_KIND } from './kinds/allergy-kind';
import { CONDITION_KIND } from './kinds/condition-kind';
import { MEDICATION_KIND } from './kinds/medication-kind';
import { VACCINATION_KIND } from './kinds/vaccination-kind';
import { VISIT_KIND } from './kinds/visit-kind';
import { WEIGHT_KIND } from './kinds/weight-kind';
import type { HealthKindId, RecordKind } from './record-kind';

export const HEALTH_KINDS: Record<HealthKindId, RecordKind> = {
    weight: WEIGHT_KIND,
    vaccinations: VACCINATION_KIND,
    medications: MEDICATION_KIND,
    allergies: ALLERGY_KIND,
    conditions: CONDITION_KIND,
    visits: VISIT_KIND,
};

export function isHealthKindId(value: string): value is HealthKindId {
    return Object.hasOwn(HEALTH_KINDS, value);
}
