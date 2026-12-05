import { Link } from '@tanstack/react-router';
import { Plus } from 'lucide-react';
import type { ReactElement } from 'react';

import { buttonVariants } from '@/shared/adogtame-care-ui/button/button-variants';
import { m } from '@/shared/i18n/paraglide/messages.js';

export function AddPetLink(): ReactElement {
    return (
        <Link to="/pets/new" className={buttonVariants({ size: 'sm' })}>
            <Plus aria-hidden="true" />
            {m.pets_add()}
        </Link>
    );
}
