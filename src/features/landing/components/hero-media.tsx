import { Heart } from 'lucide-react';
import type { ReactElement } from 'react';

import { PawMark } from '@/shared/adogtame-care-ui/logo/paw-mark';
import { m } from '@/shared/i18n/paraglide/messages.js';

export function HeroMedia(): ReactElement {
    return (
        <div className="relative">
            <div
                aria-hidden="true"
                className="bg-brand-light/50 absolute -inset-3 -rotate-3 rounded-[3rem_5rem_3rem_6rem] sm:-inset-5"
            />
            <img
                src="/images/hero-pets.webp"
                srcSet="/images/hero-pets-small.webp 640w, /images/hero-pets.webp 1280w"
                sizes="(min-width: 1024px) 560px, 100vw"
                width={1280}
                height={956}
                fetchPriority="high"
                alt={m.hero_image_alt()}
                className="shadow-soft relative h-auto w-full rounded-[2.5rem_4rem_2.5rem_5rem] object-cover"
            />
            <Heart
                aria-hidden="true"
                className="text-brand absolute -top-6 right-4 size-10 rotate-12"
            />
            <PawMark className="text-brand-light absolute -bottom-8 -left-4 size-14 -rotate-12" />
        </div>
    );
}
