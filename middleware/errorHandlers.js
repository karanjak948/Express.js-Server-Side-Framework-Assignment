const { ValidationError, NotFoundError } = require('../errors');


exports.notFound = (req, res, next) => {
    const err = new NotFoundError('Route not found');
    next(err);
};


exports.errorHandler = (err, req, res, next) => {
// normalize
    const status = err.status || (err instanceof ValidationError ? 400 : 500);


    const payload = {
        message: err.message || 'Internal Server Error'
};


if (err instanceof ValidationError) payload.details = err.errors || [];


if (process.env.NODE_ENV === 'development') {
    payload.stack = err.stack;
}


    res.status(status).json(payload);
};