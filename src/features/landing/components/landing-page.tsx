import type { ReactElement } from 'react';

import { HeroSection } from './hero-section';
import { HighlightsSection } from './highlights-section';
import { PlatformSection } from './platform-section';

export function LandingPage(): ReactElement {
    return (
        <>
            <HeroSection />
            <HighlightsSection />
            <PlatformSection />
        </>
    );
}
