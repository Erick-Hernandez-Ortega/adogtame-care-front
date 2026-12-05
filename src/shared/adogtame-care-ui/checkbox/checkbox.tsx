import type { ComponentProps, ReactElement } from 'react';

import { Checkbox as ShadcnCheckbox } from '@/shared/ui/checkbox';

type ShadcnCheckboxProps = ComponentProps<typeof ShadcnCheckbox>;

/** Props of `Checkbox`. Every other prop of the shadcn primitive is accepted too. */
export interface CheckboxProps extends ShadcnCheckboxProps {
    /** Whether it is checked (controlled). */
    checked?: ShadcnCheckboxProps['checked'];
    /**
     * Whether it starts checked (uncontrolled).
     * @default false
     */
    defaultChecked?: ShadcnCheckboxProps['defaultChecked'];
    /** Called when the checked state changes. */
    onCheckedChange?: ShadcnCheckboxProps['onCheckedChange'];
    /** Field name used in form submission. */
    name?: ShadcnCheckboxProps['name'];
    /**
     * Blocks user interaction.
     * @default false
     */
    disabled?: ShadcnCheckboxProps['disabled'];
    /** Extra classes, merged after the component's own styles. */
    className?: ShadcnCheckboxProps['className'];
}

function CheckboxRoot(props: CheckboxProps): ReactElement {
    return <ShadcnCheckbox {...props} />;
}

/**
 * On or off selection. Pair it with a `Label`.
 *
 * @example
 * <Checkbox checked={isActive} onCheckedChange={setIsActive} />
 */
export const Checkbox: typeof CheckboxRoot = CheckboxRoot;
