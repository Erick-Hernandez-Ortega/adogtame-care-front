import { z } from 'zod';

export interface LoginCredentials {
    email: string;
    password: string;
}

export const EMAIL_MAXIMUM_LENGTH: number = 508;

export const PASSWORD_MAXIMUM_LENGTH: number = 256;

/** Same bounds as `POST /auth/login`. */
export const loginCredentialsSchema: z.ZodType<LoginCredentials> = z.strictObject({
    email: z.string().max(EMAIL_MAXIMUM_LENGTH),
    password: z.string().max(PASSWORD_MAXIMUM_LENGTH),
});
