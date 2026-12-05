import { z } from 'zod';

import type { ApiRequest } from '@/shared/api/api-client';

import type { ActivityLog, RoutineSave } from './care-input';
import { buildCarePath } from './fetch-care-overview';

export function buildRoutineRequest(save: RoutineSave): ApiRequest<unknown> {
    const routines: string = buildCarePath(save.petId, 'routines');
    const schema: z.ZodType<unknown> = z.unknown();

    if (save.routineId === undefined) {
        return {
            path: routines,
            method: 'POST',
            body: { ...save.routine, timezone: save.timezone },
            schema,
        };
    }

    return {
        path: `${routines}/${encodeURIComponent(save.routineId)}`,
        method: 'PATCH',
        body: save.routine,
        schema,
    };
}

export function buildActivityRequest(log: ActivityLog): ApiRequest<unknown> {
    const { petId, routineId, ...body }: ActivityLog = log;

    return {
        path: `${buildCarePath(petId, 'routines')}/${encodeURIComponent(routineId)}/activities`,
        method: 'POST',
        body,
        schema: z.unknown(),
    };
}
