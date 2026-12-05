import type { ComponentProps, ReactElement } from 'react';

import { Skeleton as ShadcnSkeleton } from '@/shared/ui/skeleton';

type ShadcnSkeletonProps = ComponentProps<typeof ShadcnSkeleton>;

/** Props of `Skeleton`. Every other prop of the shadcn primitive is accepted too. */
export interface SkeletonProps extends ShadcnSkeletonProps {
    /** Classes that give the placeholder its size and shape. */
    className?: ShadcnSkeletonProps['className'];
}

function SkeletonRoot(props: SkeletonProps): ReactElement {
    return <ShadcnSkeleton {...props} />;
}

/**
 * Animated placeholder shown while content loads.
 *
 * @example
 * <Skeleton className="h-4 w-32" />
 */
export const Skeleton: typeof SkeletonRoot = SkeletonRoot;
