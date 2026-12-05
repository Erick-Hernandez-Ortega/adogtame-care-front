import { createFileRoute } from '@tanstack/react-router';

import { PetRegistrationPage } from '@/features/pet-management/components/pet-registration-page';
import { m } from '@/shared/i18n/paraglide/messages.js';

export const Route = createFileRoute('/_private/pets/new')({
    head: () => ({ meta: [{ title: m.pet_registration_meta_title() }] }),
    component: PetRegistrationPage,
});
