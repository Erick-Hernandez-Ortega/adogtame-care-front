import { Plus } from 'lucide-react';
import type { ReactElement } from 'react';

import { Button } from '@/shared/adogtame-care-ui/button/button';
import { Card } from '@/shared/adogtame-care-ui/card/card';
import type { ApiResult } from '@/shared/api/types/api-result.types';
import { m } from '@/shared/i18n/paraglide/messages.js';

import { saveHealthRecord } from '../api/save-health-record';
import type { RecordTarget } from '../contracts/health-inputs.contract';
import type { RecordValues } from '../contracts/health-record.contract';
import { HEALTH_KINDS } from '../definitions/health-kinds';
import type { ActiveForm } from '../types/record-form.types';
import { RecordForm } from './record-form';

interface NewRecordProps {
    target: RecordTarget;
    isOpen: boolean;
    onOpen: (form: ActiveForm) => void;
}

export function NewRecord({ target, isOpen, onOpen }: NewRecordProps): ReactElement {
    if (!isOpen) {
        return (
            <Button className="self-start" onClick={(): void => onOpen({ mode: 'create' })}>
                <Plus aria-hidden="true" />
                {m.health_add_record()}
            </Button>
        );
    }

    return (
        <Card>
            <Card.Content>
                <RecordForm
                    target={target}
                    title={m.health_new_record()}
                    submitLabel={m.health_save_record()}
                    fields={HEALTH_KINDS[target.kind].fields}
                    rules={HEALTH_KINDS[target.kind].dateRules}
                    onDone={(): void => onOpen(null)}
                    send={(values: RecordValues): Promise<ApiResult<null>> =>
                        saveHealthRecord({ data: { ...target, values } })
                    }
                />
            </Card.Content>
        </Card>
    );
}
