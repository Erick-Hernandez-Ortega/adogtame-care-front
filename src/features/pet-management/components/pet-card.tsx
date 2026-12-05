import { Link } from '@tanstack/react-router';
import { Cat, Dog, type LucideIcon } from 'lucide-react';
import type { ReactElement } from 'react';

import { Card } from '@/shared/adogtame-care-ui/card/card';
import { m } from '@/shared/i18n/paraglide/messages.js';
import { cn } from '@/shared/lib/utils';

import type { PetSummary } from '../contracts/pet.contract';
import { getSpeciesLabel } from '../messages/get-species-label';

interface PetCardProps {
    pet: PetSummary;
}

export function PetCard({ pet }: PetCardProps): ReactElement {
    // The backend stores no photos: the species illustrates the card.
    const Icon: LucideIcon = pet.species === 'DOG' ? Dog : Cat;

    return (
        <Card className="hover:ring-primary/40 relative h-full pt-0">
            <div
                className={cn(
                    'flex h-32 items-center justify-center',
                    pet.species === 'DOG'
                        ? 'bg-highlight-soft text-highlight'
                        : 'bg-brand-soft text-brand',
                )}
            >
                <Icon aria-hidden="true" className="size-14" strokeWidth={1.5} />
            </div>
            <Card.Header>
                <Card.Title>
                    <h3>
                        <Link
                            to="/pets/$petId"
                            params={{ petId: pet.id }}
                            className="after:absolute after:inset-0"
                        >
                            {pet.name}
                        </Link>
                    </h3>
                </Card.Title>
                <Card.Description>
                    {getSpeciesLabel(pet.species)} • {pet.breed.name}
                </Card.Description>
                {pet.role === 'COLLABORATOR' && (
                    <span className="bg-info-soft mt-1 w-fit rounded-full px-2 py-0.5 text-xs">
                        {m.pet_role_collaborator()}
                    </span>
                )}
            </Card.Header>
        </Card>
    );
}
