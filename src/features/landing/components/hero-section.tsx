import { Link } from '@tanstack/react-router';
import { ArrowRight } from 'lucide-react';
import type { ReactElement } from 'react';

import { buttonVariants } from '@/shared/adogtame-care-ui/button/button-variants';
import { m } from '@/shared/i18n/paraglide/messages.js';

import { HeroMedia } from './hero-media';

export function HeroSection(): ReactElement {
    return (
        <section className="mx-auto grid max-w-6xl items-center gap-12 px-6 py-10 lg:grid-cols-2 lg:py-16">
            <div className="order-2 flex flex-col gap-6 lg:order-1">
                <h1 className="text-[2rem] leading-tight font-bold text-balance sm:text-5xl">
                    {m.hero_title_start()}{' '}
                    <span className="text-primary">{m.hero_title_first_highlight()}</span>{' '}
                    {m.hero_title_joiner()}{' '}
                    <span className="text-primary">{m.hero_title_second_highlight()}</span>{' '}
                    {m.hero_title_end()}
                </h1>
                <p className="text-muted-foreground max-w-md text-base sm:text-lg">
                    {m.hero_description()}
                </p>
                <div className="flex flex-col gap-3 sm:flex-row">
                    <Link to="/register" className={buttonVariants({ size: 'lg' })}>
                        {m.hero_primary_action()}
                        <ArrowRight aria-hidden="true" />
                    </Link>
                    <a
                        href="#features"
                        className={buttonVariants({ size: 'lg', variant: 'outline' })}
                    >
                        {m.hero_secondary_action()}
                    </a>
                </div>
            </div>
            <div className="order-1 lg:order-2">
                <HeroMedia />
            </div>
        </section>
    );
}
