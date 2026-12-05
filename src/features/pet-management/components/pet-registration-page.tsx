import { Link } from '@tanstack/react-router';
import { ArrowLeft } from 'lucide-react';
import type { ReactElement } from 'react';

import { m } from '@/shared/i18n/paraglide/messages.js';

import { PetRegistrationForm } from './pet-registration-form';

export function PetRegistrationPage(): ReactElement {
    return (
        <div className="flex max-w-2xl flex-col gap-6">
            <Link to="/dashboard" className="text-primary flex w-fit items-center gap-2 text-sm">
                <ArrowLeft aria-hidden="true" className="size-4" />
                {m.back()}
            </Link>
            <div className="flex flex-col gap-1">
                <h1 className="text-[2rem] leading-tight font-bold">
                    {m.pet_registration_title()}
                </h1>
                <p className="text-muted-foreground text-base">
                    {m.pet_registration_description()}
                </p>
            </div>
            <PetRegistrationForm />
        </div>
    );
}
