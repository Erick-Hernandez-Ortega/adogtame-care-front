import type { RecordTransition } from './record-kind';

/** The single form open on a health page, if any. */
export type ActiveForm =
    | { mode: 'create' }
    | { mode: 'edit'; recordId: string }
    | { mode: 'transition'; recordId: string; transition: RecordTransition }
    | null;
