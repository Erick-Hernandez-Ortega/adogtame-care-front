import { describe, expect, it } from 'vitest';

import type { AccessSearch } from '../types/access-search.types';
import { toAccessSearch, toReturnPath } from './to-return-path';

describe('toReturnPath', (): void => {
    it('keeps own private pages', (): void => {
        const path: string = '/invitations/0f8fad5b-d9cb-469f-a165-70867728950e';

        expect(toReturnPath(path)).toBe(path);
        expect(toReturnPath('/pets/new')).toBe('/pets/new');
    });

    it('rejects anything that could leave the site', (): void => {
        for (const value of [
            'https://evil.test',
            '//evil.test',
            '/\\evil.test',
            '/\t/evil.test',
            '/pets/../..//evil.test',
            '/pets?next=//evil.test',
            '/login',
            7,
        ]) {
            expect(toReturnPath(value)).toBeUndefined();
        }
    });

    it('overrides a rejected param instead of omitting it', (): void => {
        const search: AccessSearch = toAccessSearch('https://evil.test');

        expect({ redirect: 'https://evil.test', ...search }.redirect).toBeUndefined();
    });
});
