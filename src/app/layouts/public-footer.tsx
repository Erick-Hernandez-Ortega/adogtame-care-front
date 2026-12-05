import { Heart } from 'lucide-react';
import type { ReactElement } from 'react';

import { LocaleSwitcher } from '@/app/layouts/locale-switcher';
import { PawMark } from '@/shared/adogtame-care-ui/logo/paw-mark';
import { Wave } from '@/shared/adogtame-care-ui/wave/wave';
import { m } from '@/shared/i18n/paraglide/messages.js';

export function PublicFooter(): ReactElement {
    return (
        <footer className="mt-8">
            <Wave />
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
