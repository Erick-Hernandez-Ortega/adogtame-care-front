import type { LucideIcon } from 'lucide-react';

export interface PetTab {
    to: '/pets/$petId' | '/pets/$petId/health' | '/pets/$petId/care' | '/pets/$petId/members';
    label: string;
}

export interface PrivateLink {
    to: '/dashboard' | '/pets' | '/health' | '/care' | '/calendar';
    label: string;
    icon: LucideIcon;
}

export interface NavigationLink {
    href: string;
    label: string;
}
