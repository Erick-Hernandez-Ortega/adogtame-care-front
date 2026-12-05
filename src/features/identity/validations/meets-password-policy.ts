import {
    PASSWORD_POLICY_MAXIMUM_LENGTH,
    PASSWORD_POLICY_MINIMUM_LENGTH,
} from '../constants/credentials.constants';

/** Mirrors the backend policy, which counts code points rather than UTF-16 units. */
export function meetsPasswordPolicy(password: string): boolean {
    const length: number = Array.from(password).length;

    return length >= PASSWORD_POLICY_MINIMUM_LENGTH && length <= PASSWORD_POLICY_MAXIMUM_LENGTH;
}
