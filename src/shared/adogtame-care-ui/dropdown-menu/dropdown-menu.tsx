import type { ComponentProps, ReactElement } from 'react';

import { DropdownMenu as ShadcnDropdownMenu } from '@/shared/ui/dropdown-menu';
import { DropdownMenuCheckboxItem } from './dropdown-menu-checkbox-item';
import { DropdownMenuContent } from './dropdown-menu-content';
import { DropdownMenuGroup } from './dropdown-menu-group';
import { DropdownMenuItem } from './dropdown-menu-item';
import { DropdownMenuLabel } from './dropdown-menu-label';
import { DropdownMenuPortal } from './dropdown-menu-portal';
import { DropdownMenuRadioGroup } from './dropdown-menu-radio-group';
import { DropdownMenuRadioItem } from './dropdown-menu-radio-item';
import { DropdownMenuSeparator } from './dropdown-menu-separator';
import { DropdownMenuShortcut } from './dropdown-menu-shortcut';
import { DropdownMenuSub } from './dropdown-menu-sub';
import { DropdownMenuSubContent } from './dropdown-menu-sub-content';
import { DropdownMenuSubTrigger } from './dropdown-menu-sub-trigger';
import { DropdownMenuTrigger } from './dropdown-menu-trigger';

type ShadcnDropdownMenuProps = ComponentProps<typeof ShadcnDropdownMenu>;

/** Props of `DropdownMenu`. Every other prop of the shadcn primitive is accepted too. */
export interface DropdownMenuProps extends ShadcnDropdownMenuProps {
    /** Whether the popup is open (controlled). */
    open?: ShadcnDropdownMenuProps['open'];
    /**
     * Whether it starts open (uncontrolled).
     * @default false
     */
    defaultOpen?: ShadcnDropdownMenuProps['defaultOpen'];
    /** Called when the popup opens or closes. */
    onOpenChange?: ShadcnDropdownMenuProps['onOpenChange'];
    /** Content rendered inside. */
    children?: ShadcnDropdownMenuProps['children'];
}

interface DropdownMenuParts {
    Trigger: typeof DropdownMenuTrigger;
    Portal: typeof DropdownMenuPortal;
    Content: typeof DropdownMenuContent;
    Group: typeof DropdownMenuGroup;
    Label: typeof DropdownMenuLabel;
    Item: typeof DropdownMenuItem;
    CheckboxItem: typeof DropdownMenuCheckboxItem;
    RadioGroup: typeof DropdownMenuRadioGroup;
    RadioItem: typeof DropdownMenuRadioItem;
    Separator: typeof DropdownMenuSeparator;
    Shortcut: typeof DropdownMenuShortcut;
    Sub: typeof DropdownMenuSub;
    SubTrigger: typeof DropdownMenuSubTrigger;
    SubContent: typeof DropdownMenuSubContent;
}

function DropdownMenuRoot(props: DropdownMenuProps): ReactElement {
    return <ShadcnDropdownMenu {...props} />;
}

/**
 * Menu of actions opened from a trigger.
 *
 * Parts: `DropdownMenu.Trigger`, `DropdownMenu.Portal`, `DropdownMenu.Content`,
 * `DropdownMenu.Group`, `DropdownMenu.Label`, `DropdownMenu.Item`,
 * `DropdownMenu.CheckboxItem`, `DropdownMenu.RadioGroup`, `DropdownMenu.RadioItem`,
 * `DropdownMenu.Separator`, `DropdownMenu.Shortcut`, `DropdownMenu.Sub`,
 * `DropdownMenu.SubTrigger`, `DropdownMenu.SubContent`.
 *
 * @example
 * <DropdownMenu>
 *     <DropdownMenu.Trigger>{m.actions()}</DropdownMenu.Trigger>
 *     <DropdownMenu.Content>
 *         <DropdownMenu.Item onClick={editPet}>{m.edit()}</DropdownMenu.Item>
 *     </DropdownMenu.Content>
 * </DropdownMenu>
 */
export const DropdownMenu: typeof DropdownMenuRoot & DropdownMenuParts = Object.assign(
    DropdownMenuRoot,
    {
        Trigger: DropdownMenuTrigger,
        Portal: DropdownMenuPortal,
        Content: DropdownMenuContent,
        Group: DropdownMenuGroup,
        Label: DropdownMenuLabel,
        Item: DropdownMenuItem,
        CheckboxItem: DropdownMenuCheckboxItem,
        RadioGroup: DropdownMenuRadioGroup,
        RadioItem: DropdownMenuRadioItem,
        Separator: DropdownMenuSeparator,
        Shortcut: DropdownMenuShortcut,
        Sub: DropdownMenuSub,
        SubTrigger: DropdownMenuSubTrigger,
        SubContent: DropdownMenuSubContent,
    },
);
