import type { Account, CreatedRecord, Pet } from './backend.types';
import { API_URL } from './urls.constants';

export const PASSWORD: string = 'local test password 1';

/** Prepares data directly in the backend, so each test only drives what it checks. */
export async function post<Data>(path: string, token: string | null, body?: object): Promise<Data> {
    const response: Response = await fetch(`${API_URL}${path}`, {
        method: 'POST',
        headers: {
            ...(body === undefined ? {} : { 'content-type': 'application/json' }),
            ...(token === null ? {} : { authorization: `Bearer ${token}` }),
        },
        ...(body === undefined ? {} : { body: JSON.stringify(body) }),
    });
    const text: string = await response.text();

    if (!response.ok) {
        throw new Error(`POST ${path} answered ${response.status}: ${text}`);
    }

    return (text === '' ? null : JSON.parse(text)) as Data;
}

export function buildEmail(): string {
    return `e2e-${Date.now()}-${Math.floor(Math.random() * 10_000)}@example.test`;
}

export async function createAccount(): Promise<Account> {
    const email: string = buildEmail();

    await post('/accounts', null, { email, password: PASSWORD });

    const { accessToken }: { accessToken: string } = await post('/auth/login', null, {
        email,
        password: PASSWORD,
    });

    return { email, password: PASSWORD, token: accessToken };
}

export async function createPet(owner: Account, name: string): Promise<Pet> {
    const { id }: CreatedRecord = await post('/pets', owner.token, {
        name,
        species: 'DOG',
        breed: { name: 'Mixed', kind: 'CUSTOM' },
        sex: 'UNKNOWN',
        birthInformation: { date: '2024-01-01', accuracy: 'EXACT' },
    });

    return { id, name };
}
