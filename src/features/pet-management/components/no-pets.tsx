import { PawPrint } from 'lucide-react';
import type { ReactElement } from 'react';

import { Empty } from '@/shared/adogtame-care-ui/empty/empty';
import { m } from '@/shared/i18n/paraglide/messages.js';

import { AddPetLink } from './add-pet-link';

export function NoPets(): ReactElement {
    return (
        <Empty className="bg-card rounded-2xl border">
            <Empty.Header>
                <Empty.Media variant="icon">
                    <PawPrint aria-hidden="true" />
                </Empty.Media>
                <Empty.Title>{m.pets_empty_title()}</Empty.Title>
                <Empty.Description>{m.pets_empty_description()}</Empty.Description>
            </Empty.Header>
            <Empty.Content className="items-center">
                <AddPetLink />
            </Empty.Content>
        </Empty>
    );
}
