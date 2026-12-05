import type { ReactElement } from 'react';

import { Button } from '@/shared/adogtame-care-ui/button/button';
import { ConfirmButton } from '@/shared/adogtame-care-ui/confirm-button/confirm-button';
import { FormError } from '@/shared/adogtame-care-ui/form-error/form-error';
import type { ApiAction } from '@/shared/api/types/api-action.types';
import type { ApiResult } from '@/shared/api/types/api-result.types';
import { useApiAction } from '@/shared/api/use-api-action';
import { m } from '@/shared/i18n/paraglide/messages.js';

import { changeHealthRecord } from '../api/change-health-record';
import type { RecordTarget } from '../contracts/health-inputs.contract';
import type { HealthRecord } from '../contracts/health-record.contract';
import { HEALTH_KINDS } from '../definitions/health-kinds';
import { getHealthErrorMessage } from '../messages/get-health-error-message';
import { healthRecordsQuery } from '../queries/health-records.query';
import type { ActiveForm } from '../types/record-form.types';
import type { RecordTransition } from '../types/record-kind.types';

interface RecordActionsProps {
    target: RecordTarget;
    record: HealthRecord;
    onOpen: (form: ActiveForm) => void;
}

export function RecordActions({ target, record, onOpen }: RecordActionsProps): ReactElement {
    const action: ApiAction = useApiAction(
        getHealthErrorMessage,
        healthRecordsQuery(target).queryKey,
    );
    const isBlocked: boolean = !action.isReady || action.isPending;

    function change(operation: 'delete' | 'reopen'): void {
        void action.run(
            (): Promise<ApiResult<null>> =>
                changeHealthRecord({
                    data: { ...target, recordId: record.id, action: operation, values: {} },
                }),
        );
    }

    function start(transition: RecordTransition): void {
        // Reopening takes no data.
        if (transition.id === 'reopen') {
            change('reopen');
        } else {
            onOpen({ mode: 'transition', recordId: record.id, transition });
        }
    }

    return (
        <div className="flex flex-wrap items-center gap-2">
            <Button
                variant="outline"
                size="sm"
                disabled={isBlocked}
                onClick={(): void => onOpen({ mode: 'edit', recordId: record.id })}
            >
                {m.edit()}
            </Button>
            {HEALTH_KINDS[target.kind].transitions
                .filter((transition): boolean => transition.isAvailable(record))
                .map(
                    (transition: RecordTransition): ReactElement => (
                        <Button
                            key={transition.id}
                            variant="outline"
                            size="sm"
                            disabled={isBlocked}
                            onClick={(): void => start(transition)}
                        >
                            {transition.getLabel()}
                        </Button>
                    ),
                )}
            <ConfirmButton
                label={m.delete_action()}
                question={m.health_delete_question()}
                variant="ghost"
                disabled={isBlocked}
                onConfirm={(): void => change('delete')}
            />
            <FormError message={action.errorMessage} />
        </div>
    );
}
