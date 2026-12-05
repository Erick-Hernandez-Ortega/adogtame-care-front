import { m } from '@/shared/i18n/paraglide/messages.js';

export function getMedicationStatusLabel(status: string | null | undefined): string {
    if (status === 'COMPLETED') {
        return m.medication_completed();
    }

    return status === 'DISCONTINUED' ? m.medication_discontinued() : m.medication_open();
}

export function getConditionStatusLabel(status: string | null | undefined): string {
    return status === 'RESOLVED' ? m.condition_resolved() : m.condition_active();
}
