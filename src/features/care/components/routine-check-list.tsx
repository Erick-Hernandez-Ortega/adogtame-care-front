import { type ReactElement, useState } from 'react';

import { Card } from '@/shared/adogtame-care-ui/card/card';

import type { CarePet, PetRoutine } from '../types/care-view.types';
import { RoutineCheckItem } from './routine-check-item';

interface RoutineCheckListProps {
    items: PetRoutine[];
    pets: CarePet[];
    isPetHidden?: boolean;
}

export function RoutineCheckList(props: RoutineCheckListProps): ReactElement {
    const { items, pets, isPetHidden = false }: RoutineCheckListProps = props;
    const [openRoutineId, setOpenRoutineId] = useState<string | null>(null);

    return (
        <Card>
            <Card.Content>
                <ul className="divide-y">
                    {items.map((item: PetRoutine): ReactElement => {
                        const { id }: PetRoutine['progress']['routine'] = item.progress.routine;

                        return (
                            <RoutineCheckItem
                                key={id}
                                item={item}
                                isPetHidden={isPetHidden}
                                petName={pets.find((pet): boolean => pet.id === item.petId)?.name}
                                isOpen={openRoutineId === id}
                                onOpen={(): void => setOpenRoutineId(id)}
                                onClose={(): void => setOpenRoutineId(null)}
                            />
                        );
                    })}
                </ul>
            </Card.Content>
        </Card>
    );
}
