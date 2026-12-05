import { API_URL } from './support/urls.constants';

const LOCAL_HOSTS: string[] = ['localhost', '127.0.0.1', '[::1]'];

export default async function checkBackend(): Promise<void> {
    // The tests create accounts and records that cannot all be deleted.
    if (!LOCAL_HOSTS.includes(new URL(API_URL).hostname)) {
        throw new Error(`The browser tests only run against a local backend, not ${API_URL}.`);
    }

    const isRunning: boolean = await fetch(`${API_URL}/health/live`)
        .then((response: Response): boolean => response.ok)
        .catch((): boolean => false);

    if (!isRunning) {
        throw new Error(`Start the backend first: nothing answers at ${API_URL}.`);
    }
}
