import { createServerFn } from '@tanstack/react-start';

import type { ApiResult } from '@/shared/api/api-result';
import { createServerApiClient } from '@/shared/api/create-server-api-client.server';

import type { PetSummary } from '../model/pet-summary';
import { fetchPets } from './fetch-pets';

export const listPets = createServerFn({ method: 'GET' }).handler(
    async (): Promise<ApiResult<PetSummary[]>> => await fetchPets(createServerApiClient()),
);
