import type { ReactElement } from 'react';

import { Button } from '@/shared/adogtame-care-ui/button/button';
import { m } from '@/shared/i18n/paraglide/messages.js';
import { cn } from '@/shared/lib/utils';

import { describeProgress } from '../model/describe-progress';
import { describeFrequency, getTypeOptions } from '../model/get-care-labels';
import type { OpenCareForm } from '../model/open-care-form';
import { isPending, type RoutineProgress } from '../model/routine-progress';
import { RecentDays } from './recent-days';

interface RoutineDetailsProps {
    progress: RoutineProgress;
    isReadOnly: boolean;
    onOpen: (form: OpenCareForm) => void;
}

export function RoutineDetails(props: RoutineDetailsProps): ReactElement {
    const { progress, onOpen }: RoutineDetailsProps = props;
    const { routine }: RoutineProgress = progress;

    return (
        <>
            <div className="flex flex-wrap items-start justify-between gap-2">
                <div className="flex min-w-0 flex-col">
                    <h3 className="text-base font-semibold break-words">{routine.title}</h3>
                    <p className="text-muted-foreground text-xs">
                        {getTypeOptions().find((option) => option.value === routine.type)?.label}
                        {' · '}
                        {describeFrequency(routine.frequency)}
                    </p>
                </div>
                <span
                    className={cn(
                        'rounded-full px-2 py-0.5 text-xs',
                        isPending(progress) ? 'bg-highlight-soft' : 'bg-success-soft',
                    )}
                >
                    {describeProgress(progress)}
                </span>
            </div>
            {routine.instructions && (
                <p className="text-sm whitespace-pre-line">{routine.instructions}</p>
            )}
            {progress.recentDays.length > 0 && <RecentDays days={progress.recentDays} />}
            {!props.isReadOnly && (
                <div className="flex flex-wrap gap-2">
                    <Button
                        size="sm"
                        onClick={(): void => onOpen({ mode: 'activity', routineId: routine.id })}
                    >
                        {m.care_mark_done()}
                    </Button>
                    <Button
                        variant="outline"
                        size="sm"
                        onClick={(): void => onOpen({ mode: 'edit', routineId: routine.id })}
                    >
                        {m.edit()}
                    </Button>
                </div>
            )}
        </>
    );
}
