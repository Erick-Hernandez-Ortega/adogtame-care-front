import type { ComponentProps, ReactElement } from 'react';

import { Button as ShadcnButton } from '@/shared/ui/button';
import { buttonVariants } from './button-variants';

type ShadcnButtonProps = ComponentProps<typeof ShadcnButton>;

/** Props of `Button`. Every other prop of the shadcn primitive is accepted too. */
export interface ButtonProps extends ShadcnButtonProps {
    /**
     * Color style: `default`, `outline`, `secondary`, `ghost`, `destructive` or `link`.
     * @default 'default'
     */
    variant?: ShadcnButtonProps['variant'];
    /**
     * Size: `default`, `xs`, `sm`, `lg`, `icon`, `icon-xs`, `icon-sm` or `icon-lg`.
     * @default 'default'
     */
    size?: ShadcnButtonProps['size'];
    /** Native button type. */
    type?: ShadcnButtonProps['type'];
    /** Called when the button is activated. */
    onClick?: ShadcnButtonProps['onClick'];
    /**
     * Blocks user interaction.
     * @default false
     */
    disabled?: ShadcnButtonProps['disabled'];
    /** Replaces the rendered element or composes it with another component. */
    render?: ShadcnButtonProps['render'];
    /** Extra classes, merged after the component's own styles. */
    className?: string;
    /** Content rendered inside. */
    children?: ShadcnButtonProps['children'];
}

function ButtonRoot({
    variant = 'default',
    size = 'default',
    className,
    ...props
}: ButtonProps): ReactElement {
    return (
        <ShadcnButton
            variant={variant}
            size={size}
            className={buttonVariants({ variant, size, className })}
            {...props}
        />
    );
}

/**
 * Clickable action.
 *
 * @example
 * <Button variant="outline" size="sm">
 *     {m.save()}
 * </Button>
 */
export const Button: typeof ButtonRoot = ButtonRoot;
