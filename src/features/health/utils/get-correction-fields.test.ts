import { describe, expect, it } from 'vitest';

import { MEDICATION_KIND } from '../definitions/medication-kind';
import type { RecordField } from '../types/record-kind.types';
import { getCorrectionFields } from './get-correction-fields';

function names(status: string): string[] {
    return getCorrectionFields(MEDICATION_KIND, { id: 'r1', status })
        .map((field: RecordField): string => field.name)
        .filter((name: string): boolean => ['endedDate', 'discontinuationReason'].includes(name));
}

describe('getCorrectionFields', (): void => {
    it('offers how a medication ended only once it has', (): void => {
        expect(names('OPEN')).toEqual([]);
        expect(names('COMPLETED')).toEqual(['endedDate']);
        expect(names('DISCONTINUED')).toEqual(['endedDate', 'discontinuationReason']);
    });
});
