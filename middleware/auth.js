// Simple API key check middleware
module.exports = function (req, res, next) {
    const apiKey = req.header('x-api-key');
    const expected = process.env.API_KEY || 'supersecretapikey';
    if (!apiKey || apiKey !== expected) {
        const err = new Error('Unauthorized: invalid API key');
        err.status = 401;
        return next(err);
    }
    next();
};