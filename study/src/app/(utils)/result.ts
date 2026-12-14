export class Result<T, E> {
    statusCode = 200;

    private constructor(
        public readonly isSuccess: boolean,
        private readonly error: E | null,
        private readonly value: T | null,
    ) {}

    static ok<T>(value: T): Result<T, never> {
        return new Result<T, never>(true, null, value);
    }

    static fail<E>(error: E): Result<never, E> {
        return new Result<never, E>(false, error, null);
    }

     getValue(){
        return this.value
    }

    getError(): E | null {
        return this.error;
    }

    setStatusCode(statusCode: number) {
        this.statusCode = statusCode;
    }
}