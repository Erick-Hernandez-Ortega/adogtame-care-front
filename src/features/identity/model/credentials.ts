import { z } from 'zod';

export interface Credentials {
    email: string;
    password: string;
}

export const EMAIL_MAXIMUM_LENGTH: number = 508;

export const PASSWORD_MAXIMUM_LENGTH: number = 256;

/** Same bounds as `POST /auth/login` and `POST /accounts`. */
export const credentialsSchema: z.ZodType<Credentials> = z.strictObject({
    email: z.string().max(EMAIL_MAXIMUM_LENGTH),
    password: z.string().max(PASSWORD_MAXIMUM_LENGTH),
});
