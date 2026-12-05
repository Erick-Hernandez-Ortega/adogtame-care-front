import { describe, expect, it } from 'vitest';

import { readTokenExpiry } from './read-token-expiry';

function buildToken(claims: unknown): string {
    return `header.${btoa(JSON.stringify(claims)).replaceAll('=', '')}.signature`;
}

describe('readTokenExpiry', (): void => {
    it('reads the expiry claim', (): void => {
        expect(readTokenExpiry(buildToken({ sub: 'account', exp: 2_000_000_000 }))).toEqual(
            new Date(2_000_000_000_000),
        );
    });

    it.each(['', 'not-a-token', 'a.%%%.c', buildToken({ sub: 'account' })])(
        'returns null for %j',
        (token: string): void => {
            expect(readTokenExpiry(token)).toBeNull();
        },
    );
});
