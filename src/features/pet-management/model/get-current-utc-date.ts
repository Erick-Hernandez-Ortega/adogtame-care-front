/** Today as the backend sees it, in `YYYY-MM-DD`. */
export function getCurrentUtcDate(now: Date = new Date()): string {
    return now.toISOString().slice(0, 10);
}
