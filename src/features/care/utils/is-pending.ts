import type { RoutineProgress } from '../types/care-view.types';

export function isPending({ current }: RoutineProgress): boolean {
    return current.completed < current.expected;
}
