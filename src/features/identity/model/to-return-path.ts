// Only own private pages, so a crafted link can never send the user elsewhere.
const RETURN_PATH_PATTERN: RegExp = /^\/(dashboard|pets|invitations)(\/[A-Za-z0-9-]+)*$/;

/** A page to come back to after logging in, or `undefined` when it is not allowed. */
export function toReturnPath(value: unknown): string | undefined {
    return typeof value === 'string' && RETURN_PATH_PATTERN.test(value) ? value : undefined;
}

export interface AccessSearch {
    redirect?: string | undefined;
}

/**
 * Search params of the login and registration pages. The key is always present: the
 * router merges this over the raw params, so omitting it would keep a rejected value.
 */
export function toAccessSearch(value: unknown): AccessSearch {
    return { redirect: toReturnPath(value) };
}
