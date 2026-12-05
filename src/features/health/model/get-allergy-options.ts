import type { Choice } from '@/shared/adogtame-care-ui/choice-group/choice-group';
import { m } from '@/shared/i18n/paraglide/messages.js';

export function getCategoryOptions(): Choice[] {
    return [
        { value: 'FOOD', label: m.allergy_food() },
        { value: 'MEDICATION', label: m.allergy_medication() },
        { value: 'ENVIRONMENTAL', label: m.allergy_environmental() },
        { value: 'OTHER', label: m.allergy_other() },
    ];
}

export function getSeverityOptions(): Choice[] {
    return [
        { value: 'MILD', label: m.severity_mild() },
        { value: 'MODERATE', label: m.severity_moderate() },
        { value: 'SEVERE', label: m.severity_severe() },
        { value: 'UNKNOWN', label: m.severity_unknown() },
    ];
}

export function findLabel(options: Choice[], value: string | null | undefined): string | null {
    return options.find((option: Choice): boolean => option.value === value)?.label ?? null;
}
