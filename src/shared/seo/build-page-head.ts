import type { Locale } from '@/shared/i18n/paraglide/runtime.js';

import { buildAbsoluteUrl } from './build-absolute-url';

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

const OPEN_GRAPH_LOCALES: Record<Locale, string> = {
    en: 'en_US',
    es: 'es_ES',
};

/** Escapes `<` so a value can never close the surrounding script element. */
function serializeJsonLd(data: Record<string, unknown>): string {
    return JSON.stringify(data).replaceAll('<', '\\u003c');
}

/** Title, description, canonical URL, social preview and structured data of a public page. */
export function buildPageHead(input: PageHeadInput): PageHead {
    const url: string = buildAbsoluteUrl(input.siteUrl, input.path);
    const imageUrl: string = buildAbsoluteUrl(input.siteUrl, input.image.path);
    const meta: MetaTag[] = [
        { title: input.title },
        { name: 'description', content: input.description },
        { name: 'robots', content: 'index, follow, max-image-preview:large' },
        { property: 'og:type', content: 'website' },
        { property: 'og:site_name', content: input.siteName },
        { property: 'og:title', content: input.title },
        { property: 'og:description', content: input.description },
        { property: 'og:url', content: url },
        { property: 'og:locale', content: OPEN_GRAPH_LOCALES[input.locale] },
        { property: 'og:image', content: imageUrl },
        { property: 'og:image:width', content: String(input.image.width) },
        { property: 'og:image:height', content: String(input.image.height) },
        { property: 'og:image:alt', content: input.image.alt },
        { name: 'twitter:card', content: 'summary_large_image' },
        { name: 'twitter:title', content: input.title },
        { name: 'twitter:description', content: input.description },
        { name: 'twitter:image', content: imageUrl },
        { name: 'twitter:image:alt', content: input.image.alt },
    ];

    const scripts: ScriptTag[] = input.structuredData
        ? [{ type: 'application/ld+json', children: serializeJsonLd(input.structuredData) }]
        : [];

    return { meta, links: [{ rel: 'canonical', href: url }], scripts };
}
