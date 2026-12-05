import { m } from '@/shared/i18n/paraglide/messages.js';

/** Translated problem of a chosen period. Either end may be left empty. */
export function validateHistoryRange(from: string, to: string): string | undefined {
    // Civil dates in `YYYY-MM-DD` compare correctly as text.
    return from !== '' && to !== '' && from > to ? m.care_filter_range_error() : undefined;
}
