import { createServerFn } from '@tanstack/react-start';

import { createServerApiClient } from '@/shared/api/create-server-api-client.server';
import type { ApiResult } from '@/shared/api/types/api-result.types';

import type { PetSummary } from '../contracts/pet.contract';
import { fetchPets } from './fetch-pets';

export const listPets = createServerFn({ method: 'GET' }).handler(
    async (): Promise<ApiResult<PetSummary[]>> => await fetchPets(createServerApiClient()),
);
