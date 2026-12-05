import type { ApiClient } from '@/shared/api/types/api-client.types';

import type { Credentials } from '../contracts/credentials.contract';

export interface LoginSuccess {
    isSuccessful: true;
}

export interface LoginFailure {
    isSuccessful: false;
    errorCode: string;
}

export type LoginResult = LoginSuccess | LoginFailure;

export interface PerformLoginInput {
    client: ApiClient;
    credentials: Credentials;
    startSession: (accessToken: string) => void;
}

export interface RegistrationSuccess {
    isSuccessful: true;
    /** False when the account was created but logging in afterwards failed. */
    hasSession: boolean;
}

export interface RegistrationFailure {
    isSuccessful: false;
    errorCode: string;
}

export type RegistrationResult = RegistrationSuccess | RegistrationFailure;

export interface Session {
    isAuthenticated: boolean;
    /** To keep what was cached for one account from another. */
    accountId?: string | undefined;
}
