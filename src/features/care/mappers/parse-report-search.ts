import type { CareReportSearch } from '../contracts/care-inputs.contract';
import { reportSearchSchema } from '../schemas/report-search.schema';
import { isReportPeriod } from '../utils/is-report-period';

/**
 * Every key is returned, even as `undefined`: the router merges this over the raw
 * address, where a rejected value would otherwise survive.
 */
export function parseReportSearch(search: Record<string, unknown>): CareReportSearch {
    const { from, to }: CareReportSearch = reportSearchSchema.parse(search);
    const isUnusable: boolean = from !== undefined && to !== undefined && !isReportPeriod(from, to);

    return { from: isUnusable ? undefined : from, to: isUnusable ? undefined : to };
}
