const express = require('express');
const { v4: uuidv4 } = require('uuid');
const asyncHandler = require('../utils/asyncHandler');
const auth = require('../middleware/auth');
const { validateProduct } = require('../middleware/validateProduct');
const { NotFoundError } = require('../errors');
const paginate = require('../utils/paginate');

const router = express.Router();

// In-memory products store
let products = [
  {
    id: uuidv4(),
    name: 'Milk Pack 1L',
    description: 'Fresh cow milk',
    price: 1.5,
    category: 'dairy',
    inStock: true
  }
];

// GET /api/products - list with optional category filter, pagination
router.get(
  '/',
  asyncHandler(async (req, res) => {
    let results = products.slice();

    // filtering by category
    if (req.query.category) {
      results = results.filter(
        (p) => p.category.toLowerCase() === req.query.category.toLowerCase()
      );
    }

    // search by q (name)
    if (req.query.q) {
      const q = req.query.q.toLowerCase();
      results = results.filter((p) => p.name.toLowerCase().includes(q));
    }

    // pagination
        const page = parseInt(req.query.page, 10) || 1;
        const limit = parseInt(req.query.limit, 10) || 10;
        const paged = paginate(results, page, limit);
    
        res.json({
          meta: {
            total: results.length,
            page,
            limit,
            totalPages: Math.ceil(results.length / limit)
          },
          data: paged
        });
      })
    );

    // GET /api/products/search?q=term - search shortcut (alternative)
    router.get(
      '/search',
      asyncHandler(async (req, res) => {
        const q = (req.query.q || '').toLowerCase();
        const results = products.filter((p) => p.name.toLowerCase().includes(q));
        res.json({ total: results.length, data: results });
      })
    );
    
    // GET /api/products/:id
    router.get(
      '/:id',
      asyncHandler(async (req, res) => {
        const product = products.find((p) => p.id === req.params.id);
        if (!product) throw new NotFoundError('Product not found');
        res.json(product);
      })
    );

    // POST /api/products - create (protected)
    router.post(
      '/',
      auth,
      validateProduct,
      asyncHandler(async (req, res) => {
        const { name, description, price, category, inStock } = req.body;
        const newProduct = {
          id: uuidv4(),
          name,
          description,
          price,
          category,
          inStock: !!inStock
        };
        products.push(newProduct);
        res.status(201).json(newProduct);
      })
    );

    // PUT /api/products/:id - update (protected)
    router.put(
      '/:id',
      auth,
      validateProduct,
      asyncHandler(async (req, res) => {
        const productIndex = products.findIndex((p) => p.id === req.params.id);
        if (productIndex === -1) throw new NotFoundError('Product not found');
    
        const updated = Object.assign(products[productIndex], req.body);
        products[productIndex] = updated;
        res.json(updated);
      })
    );

    // DELETE /api/products/:id (protected)
    router.delete(
      '/:id',
      auth,
      asyncHandler(async (req, res) => {
        const productIndex = products.findIndex((p) => p.id === req.params.id);
        if (productIndex === -1) throw new NotFoundError('Product not found');
        const deleted = products.splice(productIndex, 1)[0];
        res.json({ message: 'Deleted', data: deleted });
      })
    );

    // GET /api/products/stats - count by category
    router.get(
      '/stats',
      asyncHandler(async (req, res) => {
        const stats = products.reduce((acc, p) => {
          acc[p.category] = (acc[p.category] || 0) + 1;
          return acc;
        }, {});
        res.json({ total: products.length, byCategory: stats });
      })
    );
    
    module.exports = router;