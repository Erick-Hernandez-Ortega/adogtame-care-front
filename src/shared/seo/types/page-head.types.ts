import type { Locale } from '@/shared/i18n/paraglide/runtime.js';

export interface SocialImage {
    path: string;
    width: number;
    height: number;
    alt: string;
}

export interface PageHeadInput {
    siteUrl: string;
    path: string;
    siteName: string;
    title: string;
    description: string;
    locale: Locale;
    image: SocialImage;
    /** schema.org object published as JSON-LD. */
    structuredData?: Record<string, unknown>;
}

export type MetaTag =
    | { title: string }
    | { name: string; content: string }
    | { property: string; content: string };

export interface LinkTag {
    rel: string;
    href: string;
}

export interface ScriptTag {
    type: 'application/ld+json';
    children: string;
}

export interface PageHead {
    meta: MetaTag[];
    links: LinkTag[];
    scripts: ScriptTag[];
}
