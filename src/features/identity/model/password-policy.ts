export const PASSWORD_POLICY_MINIMUM_LENGTH: number = 12;

export const PASSWORD_POLICY_MAXIMUM_LENGTH: number = 128;

/** Mirrors the backend policy, which counts code points rather than UTF-16 units. */
export function meetsPasswordPolicy(password: string): boolean {
    const length: number = Array.from(password).length;

    return length >= PASSWORD_POLICY_MINIMUM_LENGTH && length <= PASSWORD_POLICY_MAXIMUM_LENGTH;
}
