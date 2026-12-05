/** Local midnight of a `YYYY-MM-DD` date, as calendars expect it. */
export function parseCivilDate(date: string): Date | undefined {
    const [year, month, day] = date.split('-').map(Number);

    if (year === undefined || month === undefined || day === undefined) {
        return undefined;
    }

    return new Date(year, month - 1, day);
}

/** `YYYY-MM-DD` of the local day of a date. `toISOString` would shift it by the time zone. */
export function toCivilDate(date: Date): string {
    const month: string = String(date.getMonth() + 1).padStart(2, '0');
    const day: string = String(date.getDate()).padStart(2, '0');

    return `${date.getFullYear()}-${month}-${day}`;
}
