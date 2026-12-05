import { formatCivilDate } from '@/shared/date/format-civil-date';

export function describeDate(date: string | null | undefined, locale: string): string | null {
    return date ? formatCivilDate(date, locale) : null;
}
