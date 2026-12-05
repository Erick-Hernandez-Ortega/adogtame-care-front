import { Plus } from 'lucide-react';
import type { ReactElement } from 'react';

import { Button } from '@/shared/adogtame-care-ui/button/button';
import { Card } from '@/shared/adogtame-care-ui/card/card';
import type { ApiResult } from '@/shared/api/api-result';
import { m } from '@/shared/i18n/paraglide/messages.js';

import type { RecordTarget } from '../api/health-requests';
import { saveHealthRecord } from '../api/save-health-record';
import type { ActiveForm } from '../model/active-form';
import { HEALTH_KINDS } from '../model/health-kinds';
import type { RecordValues } from '../model/parse-record-form';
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
                    title={m.health_new_record()}
                    submitLabel={m.health_save_record()}
                    fields={HEALTH_KINDS[target.kind].fields}
                    onDone={(): void => onOpen(null)}
                    send={(values: RecordValues): Promise<ApiResult<null>> =>
                        saveHealthRecord({ data: { ...target, values } })
                    }
                />
            </Card.Content>
        </Card>
    );
}
