import { Plus } from 'lucide-react';
import { type ReactElement, useState } from 'react';

import { Button } from '@/shared/adogtame-care-ui/button/button';
import { Card } from '@/shared/adogtame-care-ui/card/card';
import { m } from '@/shared/i18n/paraglide/messages.js';

import type { OpenCareForm } from '../model/open-care-form';
import type { RoutineProgress } from '../model/routine-progress';
import { RoutineCard } from './routine-card';
import { RoutineForm } from './routine-form';

interface RoutineListProps {
    petId: string;
    routines: RoutineProgress[];
    isReadOnly: boolean;
}

export function RoutineList({ petId, routines, isReadOnly }: RoutineListProps): ReactElement {
    const [openForm, setOpenForm] = useState<OpenCareForm>(null);

    return (
        <div className="flex flex-col gap-4">
            {isReadOnly && <p className="text-muted-foreground text-sm">{m.health_read_only()}</p>}
            {!isReadOnly && openForm?.mode !== 'create' && (
                <Button
                    className="self-start"
                    onClick={(): void => setOpenForm({ mode: 'create' })}
                >
                    <Plus aria-hidden="true" />
                    {m.care_add_routine()}
                </Button>
            )}
            {openForm?.mode === 'create' && (
                <Card>
                    <Card.Content>
                        <RoutineForm petId={petId} onDone={(): void => setOpenForm(null)} />
                    </Card.Content>
                </Card>
            )}
            {routines.length === 0 && (
                <p className="bg-card text-muted-foreground rounded-2xl border p-8 text-center text-sm">
                    {m.care_empty()}
                </p>
            )}
            <ul className="flex flex-col gap-3">
                {routines.map(
                    (progress: RoutineProgress): ReactElement => (
                        <li key={progress.routine.id}>
                            <RoutineCard
                                petId={petId}
                                progress={progress}
                                isReadOnly={isReadOnly}
                                openForm={openForm}
                                onOpen={setOpenForm}
                            />
                        </li>
                    ),
                )}
            </ul>
        </div>
    );
}
