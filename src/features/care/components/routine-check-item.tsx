import { Link } from '@tanstack/react-router';
import type { ReactElement } from 'react';

import { Button } from '@/shared/adogtame-care-ui/button/button';
import { m } from '@/shared/i18n/paraglide/messages.js';
import { cn } from '@/shared/lib/utils';

import { describeProgress } from '../messages/describe-progress';
import type { PetRoutine } from '../types/care-view.types';
import { isPending } from '../utils/is-pending';
import { ActivityForm } from './activity-form';

interface RoutineCheckItemProps {
    item: PetRoutine;
    petName: string | undefined;
    /** For lists of a single pet, already headed by its name. */
    isPetHidden: boolean;
    /** Whether the form to record it is shown. */
    isOpen: boolean;
    onOpen: () => void;
    onClose: () => void;
}

export function RoutineCheckItem(props: RoutineCheckItemProps): ReactElement {
    const { petId, progress }: PetRoutine = props.item;
    const { routine }: PetRoutine['progress'] = progress;
    const petName: string = props.petName ?? '';
    const times: string = routine.frequency.suggestedTimes.join(', ');

    return (
        <li className="flex flex-col gap-4 py-4 first:pt-0 last:pb-0">
            <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="flex min-w-0 flex-col items-start gap-1">
                    <h3 className="text-base font-semibold break-words">{routine.title}</h3>
                    {!props.isPetHidden && (
                        <Link
                            to="/pets/$petId/care"
                            params={{ petId }}
                            className="text-primary text-sm font-medium"
                        >
                            {petName}
                        </Link>
                    )}
                    {times !== '' && (
                        <p className="text-muted-foreground text-xs">
                            {m.care_pending_times({ times })}
                        </p>
                    )}
                    <span
                        className={cn(
                            'rounded-full px-2 py-0.5 text-xs',
                            isPending(progress) ? 'bg-highlight-soft' : 'bg-success-soft',
                        )}
                    >
                        {describeProgress(progress)}
                    </span>
                </div>
                {!props.isOpen && (
                    <Button
                        size="sm"
                        aria-label={m.care_pending_mark({ title: routine.title, pet: petName })}
                        onClick={props.onOpen}
                    >
                        {m.care_mark_done()}
                    </Button>
                )}
            </div>
            {props.isOpen && (
                <ActivityForm petId={petId} routineId={routine.id} onDone={props.onClose} />
            )}
        </li>
    );
}
