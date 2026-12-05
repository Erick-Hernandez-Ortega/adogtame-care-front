import { createFileRoute, notFound, Outlet } from '@tanstack/react-router';
import type { ReactElement } from 'react';

import { ensureLoaded } from '@/app/guards/ensure-loaded';
import { PetFrame } from '@/app/layouts/pet-frame';
import type { RouterAppContext } from '@/app/types/router.types';
import type { PetDetail } from '@/features/pet-management/contracts/pet.contract';
import { petQuery } from '@/features/pet-management/queries/pet.query';
import { petIdSchema } from '@/features/pet-management/schemas/pet-id.schema';
import { LoadError } from '@/shared/adogtame-care-ui/load-error/load-error';
import type { ApiResult } from '@/shared/api/types/api-result.types';
import { m } from '@/shared/i18n/paraglide/messages.js';
import { loadQuery } from '@/shared/query/load-query';

interface PetParams {
    petId: string;
}

export const Route = createFileRoute('/_private/pets/$petId')({
    loader: async ({
        context,
        params,
        location,
    }: {
        context: RouterAppContext;
        params: PetParams;
        location: { href: string };
    }): Promise<ApiResult<PetDetail>> => {
        if (!petIdSchema.safeParse(params.petId).success) {
            throw notFound();
        }

        return ensureLoaded(
            await loadQuery(
                context.queryClient,
                petQuery(params.petId),
                context.isReload(location.href),
            ),
        );
    },
    head: ({ loaderData }: { loaderData?: ApiResult<PetDetail> | undefined }) => ({
        meta: [
            {
                title: loaderData?.isSuccessful
                    ? m.pet_meta_title({ name: loaderData.data.name })
                    : m.dashboard_meta_title(),
            },
        ],
    }),
    component: PetRoute,
});

function PetRoute(): ReactElement {
    const pet: ApiResult<PetDetail> = Route.useLoaderData();

    if (!pet.isSuccessful) {
        return <LoadError errorCode={pet.errorCode} />;
    }

    return (
        <PetFrame pet={pet.data}>
            <Outlet />
        </PetFrame>
    );
}
