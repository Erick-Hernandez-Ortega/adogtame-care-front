/** Response of `POST /auth/login`. */
export interface LoginResponse {
    accessToken: string;
}

/** What the frontend reads from the response of `POST /accounts`. */
export interface CreatedAccount {
    id: string;
}
