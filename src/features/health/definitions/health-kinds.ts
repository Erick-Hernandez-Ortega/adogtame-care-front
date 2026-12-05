import type { HealthKindId, RecordKind } from '../types/record-kind.types';
import { ALLERGY_KIND } from './allergy-kind';
import { CONDITION_KIND } from './condition-kind';
import { MEDICATION_KIND } from './medication-kind';
import { VACCINATION_KIND } from './vaccination-kind';
import { VISIT_KIND } from './visit-kind';
import { WEIGHT_KIND } from './weight-kind';

export const HEALTH_KINDS: Record<HealthKindId, RecordKind> = {
    weight: WEIGHT_KIND,
    vaccinations: VACCINATION_KIND,
    medications: MEDICATION_KIND,
    allergies: ALLERGY_KIND,
    conditions: CONDITION_KIND,
    visits: VISIT_KIND,
};
