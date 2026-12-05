import type { ReactElement } from 'react';

import { Card } from '@/shared/adogtame-care-ui/card/card';

import type { OpenCareForm } from '../model/open-care-form';
import type { RoutineProgress } from '../model/routine-progress';
import { ActivityForm } from './activity-form';
import { RoutineDetails } from './routine-details';
import { RoutineForm } from './routine-form';

interface RoutineCardProps {
    petId: string;
    progress: RoutineProgress;
    isReadOnly: boolean;
    openForm: OpenCareForm;
    onOpen: (form: OpenCareForm) => void;
}

export function RoutineCard(props: RoutineCardProps): ReactElement {
    const { petId, progress, openForm, onOpen }: RoutineCardProps = props;
    const mode: 'edit' | 'activity' | null =
        openForm !== null &&
        openForm.mode !== 'create' &&
        openForm.routineId === progress.routine.id
            ? openForm.mode
            : null;
    const close = (): void => onOpen(null);

    return (
        <Card>
            <Card.Content className="flex flex-col gap-4">
                {mode === 'edit' ? (
                    <RoutineForm petId={petId} routine={progress.routine} onDone={close} />
                ) : (
                    <RoutineDetails
                        progress={progress}
                        isReadOnly={props.isReadOnly || mode === 'activity'}
                        onOpen={onOpen}
                    />
                )}
                {mode === 'activity' && (
                    <ActivityForm petId={petId} routineId={progress.routine.id} onDone={close} />
                )}
            </Card.Content>
        </Card>
    );
}
