import type { ComponentProps, ReactElement } from 'react';

import { cn } from '@/shared/lib/utils';
import { Skeleton as ShadcnSkeleton } from '@/shared/ui/skeleton';

type ShadcnSkeletonProps = ComponentProps<typeof ShadcnSkeleton>;

/** Props of `Skeleton`. Every other prop of the shadcn primitive is accepted too. */
export interface SkeletonProps extends ShadcnSkeletonProps {
    /** Classes that give the placeholder its size and shape. */
    className?: ShadcnSkeletonProps['className'];
}

function SkeletonRoot({ className, ...props }: SkeletonProps): ReactElement {
    return <ShadcnSkeleton className={cn('rounded-lg', className)} {...props} />;
}

/**
 * Animated placeholder shown while content loads.
 *
 * @example
 * <Skeleton className="h-4 w-32" />
 */
export const Skeleton: typeof SkeletonRoot = SkeletonRoot;
