import { describe, expect, it } from 'vitest';

import { buildChangeRequest, buildSaveRequest } from './health-requests';

const PET: string = 'pet-1';

describe('health requests', (): void => {
    it('creates without empty values or unknown properties', (): void => {
        expect(
            buildSaveRequest({
                petId: PET,
                kind: 'conditions',
                values: { name: 'Asthma', diagnosedDate: null, status: 'RESOLVED' },
            }),
        ).toMatchObject({
            path: '/pets/pet-1/health/medical-conditions',
            method: 'POST',
            body: { name: 'Asthma' },
        });
    });

    it('corrects sending null to clear', (): void => {
        const request = buildSaveRequest({
            petId: PET,
            kind: 'vaccinations',
            recordId: 'r1',
            values: { vaccineName: 'Rabies', appliedDate: '2026-01-01', nextDueDate: null },
        });

        expect(request.path).toBe('/pets/pet-1/health/vaccination-records/r1');
        expect(request.method).toBe('PATCH');
        expect(request.body).toEqual({
            vaccineName: 'Rabies',
            appliedDate: '2026-01-01',
            nextDueDate: null,
        });
    });

    it('corrects how a medication ended only when the form offered it', (): void => {
        const medication = { petId: PET, kind: 'medications' as const };
        const values = { name: 'Drops', endedDate: '2026-01-02' };

        expect(buildSaveRequest({ ...medication, recordId: 'r1', values }).body).toHaveProperty(
            'endedDate',
            '2026-01-02',
        );
        expect(
            buildSaveRequest({ ...medication, recordId: 'r1', values: { name: 'Drops' } }).body,
        ).not.toHaveProperty('endedDate');
        expect(buildSaveRequest({ ...medication, values }).body).not.toHaveProperty('endedDate');
    });

    it('sends only what each change of state takes', (): void => {
        const target = { petId: PET, kind: 'medications' as const, recordId: 'r1' };

        expect(buildChangeRequest({ ...target, action: 'complete', values: {} })).toMatchObject({
            path: '/pets/pet-1/health/medications/r1/complete',
            body: { endedDate: null },
        });
        expect(buildChangeRequest({ ...target, action: 'reopen', values: {} }).body).toEqual({});
        expect(buildChangeRequest({ ...target, action: 'delete', values: {} }).method).toBe(
            'DELETE',
        );
    });
});
