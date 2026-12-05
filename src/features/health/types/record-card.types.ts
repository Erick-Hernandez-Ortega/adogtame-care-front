import type { RecordTarget } from '../contracts/health-inputs.contract';
import type { HealthRecord } from '../contracts/health-record.contract';
import type { ActiveForm } from './record-form.types';

export interface RecordCardProps {
    target: RecordTarget;
    record: HealthRecord;
    isReadOnly: boolean;
    activeForm: ActiveForm;
    onOpen: (form: ActiveForm) => void;
}
