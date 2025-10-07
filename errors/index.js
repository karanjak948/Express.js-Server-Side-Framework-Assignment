class AppError extends Error {
    constructor(message, status = 500) {
        super(message);
        this.status = status;
    }
}


class NotFoundError extends AppError {
    constructor(message = 'Not found') {
        super(message, 404);
    }
}


class ValidationError extends AppError {
    constructor(message = 'Validation failed', errors = []) {
        super(message, 400);
        this.errors = errors;
    }
}


module.exports = {
    AppError,
    NotFoundError,
    ValidationError
};