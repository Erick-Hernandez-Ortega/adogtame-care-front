/** Date and time of a completion in the time zone it was recorded in. */
export function formatCompletion(instant: string, timezone: string, locale: string): string {
    return new Intl.DateTimeFormat(locale, {
        dateStyle: 'long',
        timeStyle: 'short',
        timeZone: timezone,
    }).format(new Date(instant));
}
