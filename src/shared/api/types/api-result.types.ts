export interface ApiSuccess<Data> {
    isSuccessful: true;
    data: Data;
}

export interface ApiFailure {
    isSuccessful: false;
    errorCode: string;
}

/** Outcome of a backend operation. Server functions return failures as data. */
export type ApiResult<Data> = ApiSuccess<Data> | ApiFailure;
