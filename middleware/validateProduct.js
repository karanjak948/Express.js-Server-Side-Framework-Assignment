const { ValidationError } = require('../errors');


function validateProductBody(body) {
    const errors = [];
    if (!body.name || typeof body.name !== 'string' || body.name.trim() === '') {
        errors.push('name is required and must be a non-empty string');
    }
    if (body.price == null || typeof body.price !== 'number' || body.price < 0) {
        errors.push('price is required and must be a non-negative number');
    }
    if (!body.category || typeof body.category !== 'string') {
        errors.push('category is required and must be a string');
    }
    if (body.inStock != null && typeof body.inStock !== 'boolean') {
        errors.push('inStock must be boolean when provided');
    }
    return errors;
}


exports.validateProduct = (req, res, next) => {
    const errors = validateProductBody(req.body);
    if (errors.length) {
        return next(new ValidationError('Invalid product data', errors));
    }
    next();
};