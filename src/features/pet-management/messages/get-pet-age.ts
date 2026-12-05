import { m } from '@/shared/i18n/paraglide/messages.js';

import type { BirthInformation } from '../contracts/pet.contract';

function countFullMonths(from: string, to: string): number {
    const [fromYear = 0, fromMonth = 0, fromDay = 0] = from.split('-').map(Number);
    const [toYear = 0, toMonth = 0, toDay = 0] = to.split('-').map(Number);
    const months: number = (toYear - fromYear) * 12 + toMonth - fromMonth;

    return Math.max(0, toDay < fromDay ? months - 1 : months);
}

function describeMonths(months: number): string {
    if (months >= 24) {
        return m.age_years({ count: Math.floor(months / 12) });
    }

    if (months >= 12) {
        return m.age_one_year();
    }

    if (months >= 2) {
        return m.age_months({ count: months });
    }

    return months === 1 ? m.age_one_month() : m.age_under_one_month();
}

export function getPetAge(birth: BirthInformation, today: string): string {
    const age: string = describeMonths(countFullMonths(birth.date, today));

    return birth.accuracy === 'APPROXIMATE' ? m.age_approximate({ age }) : age;
}
