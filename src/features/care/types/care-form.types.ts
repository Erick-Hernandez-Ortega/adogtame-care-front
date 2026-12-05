import type { FormEvent } from 'react';

import type { ApiAction } from '@/shared/api/types/api-action.types';

import type { ActivityDraft } from '../contracts/care-activity.contract';
import type { CareRoutine, RoutineDraft } from '../contracts/care-routine.contract';

export interface RoutineErrors {
    title?: string;
    timesPerPeriod?: string;
    suggestedTimes?: string;
}

export type ParsedRoutineForm =
    | { isValid: true; routine: RoutineDraft }
    | { isValid: false; errors: RoutineErrors };

export interface ActivityErrors {
    date?: string;
    time?: string;
}

export type ParsedActivityForm =
    | { isValid: true; activity: ActivityDraft }
    | { isValid: false; errors: ActivityErrors };

export interface RoutineFormOptions {
    petId: string;
    /** Routine being corrected. Absent when creating. */
    routine?: CareRoutine | undefined;
    onDone: () => void;
}

export interface RoutineFormState extends Omit<ApiAction, 'run'> {
    fieldErrors: RoutineErrors;
    handleSubmit: (event: FormEvent<HTMLFormElement>) => Promise<void>;
}

export interface ActivityFormOptions {
    petId: string;
    routineId: string;
    onDone: () => void;
}

export interface ActivityFormState extends Omit<ApiAction, 'run'> {
    fieldErrors: ActivityErrors;
    handleSubmit: (event: FormEvent<HTMLFormElement>) => Promise<void>;
}
