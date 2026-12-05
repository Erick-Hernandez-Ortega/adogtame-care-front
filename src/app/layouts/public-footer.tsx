import { Heart } from 'lucide-react';
import type { ReactElement } from 'react';

import { LocaleSwitcher } from '@/app/layouts/locale-switcher';
import { PawMark } from '@/shared/adogtame-care-ui/logo/paw-mark';
import { m } from '@/shared/i18n/paraglide/messages.js';

export function PublicFooter(): ReactElement {
    return (
        <footer className="mt-8">
            <svg
                viewBox="0 0 1440 80"
                preserveAspectRatio="none"
                aria-hidden="true"
                className="fill-brand-soft -mb-px block h-12 w-full sm:h-20"
            >
                <path d="M0 48C240 0 480 0 720 32s480 40 720-8v56H0Z" />
            </svg>
            <div className="bg-brand-soft flex flex-col items-center gap-4 px-6 pt-2 pb-10 text-center">
                <PawMark className="text-brand size-10" />
                <p className="font-heading text-secondary-foreground flex items-center gap-2 text-xl font-semibold italic">
                    {m.footer_motto()}
                    <Heart aria-hidden="true" className="size-5 shrink-0" />
                </p>
                <div className="lg:hidden">
                    <LocaleSwitcher />
                </div>
            </div>
        </footer>
    );
}
