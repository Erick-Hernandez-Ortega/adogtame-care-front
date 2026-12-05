import type { ReactElement } from 'react';

import type { ApiResult } from '@/shared/api/types/api-result.types';
import { m } from '@/shared/i18n/paraglide/messages.js';

import { changeHealthRecord } from '../api/change-health-record';
import { saveHealthRecord } from '../api/save-health-record';
import type { RecordValues } from '../contracts/health-record.contract';
import { HEALTH_KINDS } from '../definitions/health-kinds';
import type { RecordCardProps } from '../types/record-card.types';
import { getCorrectionFields } from '../utils/get-correction-fields';
import { RecordForm } from './record-form';

/** Correction of a record, or the data a change of state asks for. */
export function RecordCardForm(props: RecordCardProps): ReactElement | null {
    const { target, record, activeForm, onOpen }: RecordCardProps = props;
    const close = (): void => onOpen(null);

    if (activeForm?.mode === 'transition') {
        const { transition } = activeForm;

        return (
            <RecordForm
                key={transition.id}
                target={target}
                title={transition.getLabel()}
                submitLabel={m.confirm()}
                fields={transition.fields}
                rules={transition.dateRules}
                stored={record}
                onDone={close}
                send={(values: RecordValues): Promise<ApiResult<null>> =>
                    changeHealthRecord({
                        data: { ...target, recordId: record.id, action: transition.id, values },
                    })
                }
            />
        );
    }

    return (
        <RecordForm
            target={target}
            title={m.health_edit_record()}
            submitLabel={m.save_changes()}
            fields={getCorrectionFields(HEALTH_KINDS[target.kind], record)}
            rules={HEALTH_KINDS[target.kind].dateRules}
            stored={record}
            record={record}
            onDone={close}
            send={(values: RecordValues): Promise<ApiResult<null>> =>
                saveHealthRecord({ data: { ...target, recordId: record.id, values } })
            }
        />
    );
}
