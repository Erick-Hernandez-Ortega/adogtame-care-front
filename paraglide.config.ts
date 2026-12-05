import type { paraglideVitePlugin } from '@inlang/paraglide-js';

type ParaglideOptions = Parameters<typeof paraglideVitePlugin>[0];

// Shared by the application and the test configuration so both compile the same messages.
export const PARAGLIDE_OPTIONS: ParaglideOptions = {
    project: './project.inlang',
    outdir: './src/shared/i18n/paraglide',
    outputStructure: 'message-modules',
    strategy: ['cookie', 'preferredLanguage', 'baseLocale'],
    cookieSameSite: 'lax',
    cookieSecure: 'auto',
};
