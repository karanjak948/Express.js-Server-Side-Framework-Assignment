require('dotenv').config();
const express = require('express');
const bodyParser = require('body-parser');
const productRoutes = require('./routes/products');
const logger = require('./middleware/logger');
const { errorHandler, notFound } = require('./middleware/errorHandlers');


const app = express();
const PORT = process.env.PORT || 3000;


// Middleware
app.use(bodyParser.json()); // Task 3: parse JSON request bodies
app.use(logger); // custom logger


// Hello world route
app.get('/', (req, res) => {
    res.json({ message: 'Hello World — Express API is running' });
});


// API routes
app.use('/api/products', productRoutes);


// 404 handler for unknown routes
app.use(notFound);


// Global error handler
app.use(errorHandler);


app.listen(PORT, () => {
    console.log(`Server listening on port ${PORT}`);
});