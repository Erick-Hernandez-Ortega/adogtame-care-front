import { cn } from '@/shared/lib/utils';
import { buttonVariants as shadcnButtonVariants } from '@/shared/ui/button';

export type ButtonVariantOptions = NonNullable<Parameters<typeof shadcnButtonVariants>[0]>;

type ButtonVariant = NonNullable<ButtonVariantOptions['variant']>;

type ButtonSize = NonNullable<ButtonVariantOptions['size']>;

const BASE_CLASSES: string = 'font-heading rounded-xl text-sm font-semibold';

const VARIANT_CLASSES: Record<ButtonVariant, string> = {
    default: 'shadow-soft hover:bg-primary/90',
    outline: 'border-primary/40 bg-card text-primary hover:bg-secondary hover:text-primary',
    secondary: '',
    ghost: '',
    destructive: '',
    link: '',
};

const SIZE_CLASSES: Record<ButtonSize, string> = {
    default: 'h-11 px-5',
    xs: 'h-7 rounded-lg px-3 text-xs',
    sm: 'h-9 rounded-lg px-4 text-sm',
    lg: 'h-12 px-7 text-base',
    icon: 'size-11',
    'icon-xs': 'size-7 rounded-lg',
    'icon-sm': 'size-9 rounded-lg',
    'icon-lg': 'size-12',
};

/** Class builder of `Button`, to style other elements (for example a link) like a button. */
export function buttonVariants(options: ButtonVariantOptions = {}): string {
    const variant: ButtonVariant = options.variant ?? 'default';
    const size: ButtonSize = options.size ?? 'default';

    return cn(
        shadcnButtonVariants({ variant, size }),
        BASE_CLASSES,
        VARIANT_CLASSES[variant],
        SIZE_CLASSES[size],
        options.className,
    );
}
