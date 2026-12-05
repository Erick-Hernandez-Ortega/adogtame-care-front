import { PawPrint } from 'lucide-react';
import type { ReactElement } from 'react';

import { AddPetLink } from '@/features/pet-management/components/add-pet-link';
import { Empty } from '@/shared/adogtame-care-ui/empty/empty';
import { m } from '@/shared/i18n/paraglide/messages.js';

/** What a view across pets shows when there is no pet to ask about. */
export function NoActivePets(): ReactElement {
    return (
        <Empty className="bg-card rounded-2xl border">
            <Empty.Header>
                <Empty.Media variant="icon">
                    <PawPrint aria-hidden="true" />
                </Empty.Media>
                <Empty.Title>{m.no_active_pets_title()}</Empty.Title>
                <Empty.Description>{m.no_active_pets_description()}</Empty.Description>
            </Empty.Header>
            <Empty.Content className="items-center">
                <AddPetLink />
            </Empty.Content>
        </Empty>
    );
}
