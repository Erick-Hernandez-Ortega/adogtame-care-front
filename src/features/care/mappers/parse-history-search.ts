import type { CareHistoryFilters } from '../contracts/care-inputs.contract';
import { historySearchSchema } from '../schemas/history-search.schema';

/**
 * Every key is returned, even as `undefined`: the router merges this over the raw
 * address, where a rejected value would otherwise survive.
 */
export function parseHistorySearch(search: Record<string, unknown>): CareHistoryFilters {
    const { routineId, from, to }: CareHistoryFilters = historySearchSchema.parse(search);
    const isReversed: boolean = from !== undefined && to !== undefined && from > to;

    return { routineId, from: isReversed ? undefined : from, to: isReversed ? undefined : to };
}
