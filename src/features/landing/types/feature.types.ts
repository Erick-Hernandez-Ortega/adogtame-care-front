import type { LucideIcon } from 'lucide-react';

export type FeatureTone = 'brand' | 'highlight' | 'success' | 'info';

export interface Feature {
    icon: LucideIcon;
    tone: FeatureTone;
    title: string;
    description: string;
}
