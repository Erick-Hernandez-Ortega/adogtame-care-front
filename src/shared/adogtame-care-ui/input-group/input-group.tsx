import type { ComponentProps, ReactElement } from 'react';

import { cn } from '@/shared/lib/utils';
import { InputGroup as ShadcnInputGroup } from '@/shared/ui/input-group';

import { InputGroupAddon } from './input-group-addon';
import { InputGroupButton } from './input-group-button';
import { InputGroupInput } from './input-group-input';
import { InputGroupText } from './input-group-text';
import { InputGroupTextarea } from './input-group-textarea';

type ShadcnInputGroupProps = ComponentProps<typeof ShadcnInputGroup>;

/** Props of `InputGroup`. Every other prop of the shadcn primitive is accepted too. */
export interface InputGroupProps extends ShadcnInputGroupProps {
    /** Extra classes, merged after the component's own styles. */
    className?: ShadcnInputGroupProps['className'];
    /** Content rendered inside. */
    children?: ShadcnInputGroupProps['children'];
}

interface InputGroupParts {
    Addon: typeof InputGroupAddon;
    Button: typeof InputGroupButton;
    Text: typeof InputGroupText;
    Input: typeof InputGroupInput;
    Textarea: typeof InputGroupTextarea;
}

function InputGroupRoot({ className, ...props }: InputGroupProps): ReactElement {
    return (
        <ShadcnInputGroup className={cn('bg-card h-11 rounded-xl px-1', className)} {...props} />
    );
}

/**
 * Text field combined with addons or buttons.
 *
 * Parts: `InputGroup.Addon`, `InputGroup.Button`, `InputGroup.Text`, `InputGroup.Input`,
 * `InputGroup.Textarea`.
 *
 * @example
 * <InputGroup>
 *     <InputGroup.Input id="weight" />
 *     <InputGroup.Addon align="inline-end">kg</InputGroup.Addon>
 * </InputGroup>
 */
export const InputGroup: typeof InputGroupRoot & InputGroupParts = Object.assign(InputGroupRoot, {
    Addon: InputGroupAddon,
    Button: InputGroupButton,
    Text: InputGroupText,
    Input: InputGroupInput,
    Textarea: InputGroupTextarea,
});
