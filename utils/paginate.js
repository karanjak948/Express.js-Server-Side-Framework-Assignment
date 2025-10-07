module.exports = function paginate(items = [], page = 1, limit = 10) {
    const start = (page - 1) * limit;
    return items.slice(start, start + limit);
};