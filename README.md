# Express RESTful API - Products


## Getting started


1. Copy files into a new project folder.
2. Run `npm install` to install dependencies.
3. Create a `.env` file from `.env.example` and set `API_KEY` and `PORT` as desired.
4. Start the server: `npm start` (or `npm run dev` with nodemon).


## API quick reference


- `GET /` — Hello world message
- `GET /api/products` — List products. Query params:
- `category` — filter by category
- `page` — page number (pagination)
- `limit` — items per page
- `q` — search in product name
- `GET /api/products/:id` — Get product by id
- `POST /api/products` — Create product (requires `x-api-key` header)
- `PUT /api/products/:id` — Update product (requires `x-api-key` header)
- `DELETE /api/products/:id` — Delete product (requires `x-api-key` header)
- `GET /api/products/search?q=term` — Search products by name
- `GET /api/products/stats` — Get product statistics (count by category)


### Product body example (JSON)


```json
{
"name": "Yoghurt 500g",
"description": "Plain yoghurt",
"price": 2.5,
"category": "dairy",
"inStock": true
}