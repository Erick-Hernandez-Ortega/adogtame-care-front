import { createServerFn } from '@tanstack/react-start';

import { createServerApiClient } from '@/shared/api/create-server-api-client.server';

import { fetchActivePets, type PetListResult } from './fetch-active-pets';

export const listPets = createServerFn({ method: 'GET' }).handler(
    async (): Promise<PetListResult> => await fetchActivePets(createServerApiClient()),
);
