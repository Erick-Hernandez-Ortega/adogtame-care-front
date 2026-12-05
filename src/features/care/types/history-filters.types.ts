import type { FormEvent } from 'react';

export interface HistoryFiltersState {
    rangeError: string | undefined;
    handleSubmit: (event: FormEvent<HTMLFormElement>) => Promise<void>;
}
