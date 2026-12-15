// (utils)/result.ts
type Success<T> = {
    isSuccess: true;
    value: T;
    error: null;
    statusCode: number;
};

type Failure<E> = {
    isSuccess: false;
    value: null;
    error: E;
    statusCode: number;
};

export type Result<T, E> = Success<T> | Failure<E>;

export const Result = {
    ok<T>(value: T, statusCode = 200): Success<T> {
        return { isSuccess: true, value, error: null, statusCode };
    },

    fail<E>(error: E, statusCode = 500): Failure<E> {
        return { isSuccess: false, value: null, error, statusCode };
    },
};