/** Joins the public origin of the app with an absolute path such as `/images/a.jpg`. */
export function buildAbsoluteUrl(siteUrl: string, path: string): string {
    return new URL(path, siteUrl).toString();
}
