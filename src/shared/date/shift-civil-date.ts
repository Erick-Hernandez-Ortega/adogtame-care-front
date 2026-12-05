const DAY_MILLISECONDS: number = 86_400_000;

/** The `YYYY-MM-DD` date a number of days after (or before) another. */
export function shiftCivilDate(date: string, days: number): string {
    const shifted: number = Date.parse(`${date}T00:00:00Z`) + days * DAY_MILLISECONDS;

    return new Date(shifted).toISOString().slice(0, 10);
}

/** The Monday that starts the week of a date. */
export function getWeekStart(date: string): string {
    const weekday: number = new Date(`${date}T00:00:00Z`).getUTCDay();

    return shiftCivilDate(date, -((weekday + 6) % 7));
}

/** Today in an IANA time zone, as `YYYY-MM-DD`. */
export function getLocalDate(instant: Date, timezone: string): string {
    // The Canadian English format is `YYYY-MM-DD`.
    return new Intl.DateTimeFormat('en-CA', { timeZone: timezone }).format(instant);
}
