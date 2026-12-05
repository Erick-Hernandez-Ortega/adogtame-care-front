import type { ComponentProps, ReactElement } from 'react';

import { InputGroupTextarea as ShadcnInputGroupTextarea } from '@/shared/ui/input-group';

type ShadcnInputGroupTextareaProps = ComponentProps<typeof ShadcnInputGroupTextarea>;

/** Props of `InputGroup.Textarea`. Every other prop of the shadcn primitive is accepted too. */
export interface InputGroupTextareaProps extends ShadcnInputGroupTextareaProps {
    /** Hint shown while empty. */
    placeholder?: ShadcnInputGroupTextareaProps['placeholder'];
    /**
     * Blocks user interaction.
     * @default false
     */
    disabled?: ShadcnInputGroupTextareaProps['disabled'];
    /** Extra classes, merged after the component's own styles. */
    className?: ShadcnInputGroupTextareaProps['className'];
}

/**
 * Multiline field of the group.
 * Use it as `InputGroup.Textarea`.
 */
export function InputGroupTextarea(props: InputGroupTextareaProps): ReactElement {
    return <ShadcnInputGroupTextarea {...props} />;
}
