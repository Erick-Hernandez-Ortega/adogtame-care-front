/** A `YYYY-MM-DD` date written out for a locale, without time zone shifts. */
export function formatCivilDate(date: string, locale: string): string {
    return new Intl.DateTimeFormat(locale, { dateStyle: 'long', timeZone: 'UTC' }).format(
        new Date(`${date}T00:00:00Z`),
    );
}
