import type { ReactElement } from 'react';
import { Button } from '@/shared/adogtame-care-ui/button/button';
import { m } from '@/shared/i18n/paraglide/messages.js';
import { getLocale, type Locale, locales, setLocale } from '@/shared/i18n/paraglide/runtime.js';

// Each language is shown in its own name, so these are not translated.
const LOCALE_NAMES: Record<Locale, string> = {
    en: 'English',
    es: 'Español',
};

export function LocaleSwitcher(): ReactElement {
    const currentLocale: Locale = getLocale();

    return (
        <fieldset className="flex gap-1" aria-label={m.locale_switcher_label()}>
            {locales.map((locale: Locale): ReactElement => {
                const isCurrent: boolean = locale === currentLocale;

                return (
                    <Button
                        key={locale}
                        type="button"
                        size="sm"
                        variant={isCurrent ? 'secondary' : 'ghost'}
                        aria-pressed={isCurrent}
                        lang={locale}
                        onClick={(): void => {
                            void setLocale(locale);
                        }}
                    >
                        {LOCALE_NAMES[locale]}
                    </Button>
                );
            })}
        </fieldset>
    );
}
