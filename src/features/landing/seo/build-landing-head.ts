import { m } from '@/shared/i18n/paraglide/messages.js';
import { buildAbsoluteUrl } from '@/shared/seo/build-absolute-url';
import { buildPageHead } from '@/shared/seo/build-page-head';
import type { PageHead, SocialImage } from '@/shared/seo/types/page-head.types';

import type { LandingHeadInput } from '../types/landing-head.types';

const SOCIAL_IMAGE_PATH: string = '/images/social-cover.jpg';

export function buildLandingHead({ siteUrl, locale }: LandingHeadInput): PageHead {
    const siteName: string = m.app_name({}, { locale });
    const title: string = m.landing_meta_title({}, { locale });
    const description: string = m.landing_meta_description({}, { locale });
    const image: SocialImage = {
        path: SOCIAL_IMAGE_PATH,
        width: 1200,
        height: 630,
        alt: m.social_image_alt({}, { locale }),
    };

    return buildPageHead({
        siteUrl,
        path: '/',
        siteName,
        title,
        description,
        locale,
        image,
        structuredData: {
            '@context': 'https://schema.org',
            '@type': 'WebApplication',
            name: siteName,
            url: buildAbsoluteUrl(siteUrl, '/'),
            description,
            image: buildAbsoluteUrl(siteUrl, image.path),
            applicationCategory: 'LifestyleApplication',
            operatingSystem: 'Web',
            inLanguage: locale,
        },
    });
}
