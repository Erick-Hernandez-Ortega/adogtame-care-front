export interface CredentialsFieldErrors {
    email?: string;
    password?: string;
}

/** Drops the fields without a problem, so an empty object means the form can be sent. */
export function buildFieldErrors(
    email: string | undefined,
    password: string | undefined,
): CredentialsFieldErrors {
    const errors: CredentialsFieldErrors = {};

    if (email !== undefined) {
        errors.email = email;
    }

    if (password !== undefined) {
        errors.password = password;
    }

    return errors;
}
