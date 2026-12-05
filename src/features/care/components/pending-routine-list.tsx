import { type ReactElement, useState } from 'react';

import { Card } from '@/shared/adogtame-care-ui/card/card';

import type { CarePet, PendingRoutine } from '../types/care-view.types';
import { PendingRoutineItem } from './pending-routine-item';

interface PendingRoutineListProps {
    pending: PendingRoutine[];
    pets: CarePet[];
}

export function PendingRoutineList({ pending, pets }: PendingRoutineListProps): ReactElement {
    const [openRoutineId, setOpenRoutineId] = useState<string | null>(null);

    return (
        <Card>
            <Card.Content>
                <ul className="divide-y">
                    {pending.map((item: PendingRoutine): ReactElement => {
                        const { id }: PendingRoutine['progress']['routine'] = item.progress.routine;

                        return (
                            <PendingRoutineItem
                                key={id}
                                pending={item}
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
