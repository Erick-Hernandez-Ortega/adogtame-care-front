import { z } from 'zod';

import { EMAIL_MAXIMUM_LENGTH, PASSWORD_MAXIMUM_LENGTH } from '../constants/credentials.constants';
import type { Credentials } from '../contracts/credentials.contract';

/** Same bounds as `POST /auth/login` and `POST /accounts`. */
export const credentialsSchema: z.ZodType<Credentials> = z.strictObject({
    email: z.string().max(EMAIL_MAXIMUM_LENGTH),
    password: z.string().max(PASSWORD_MAXIMUM_LENGTH),
});
