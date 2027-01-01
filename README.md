# Shelfora - Node.js + Express REST API

A lightweight e-commerce application that combines server-rendered HTML pages
with JSON REST endpoints. Built with Node.js and Express, Shelfora demonstrates
routing, middleware, query filtering, content negotiation, and integration
testing.

## Features

- Dual responses: Serves EJS-rendered HTML pages and JSON API payloads depending
  on the request.
- Product querying: Filtering endpoints for category, stock status (`inStock`),
  and price ranges.
- Redis caching: Product query results are cached for 10 minutes to speed up
  responses and reduce database load.
- Automated tests: Route and query tests (`categories.test.ts`,
  `inStock.test.ts`, `priceQuery.test.ts`).

## Tech Stack

- Node + Express: REST API routing, middleware, and content negotiation
  (HTML/JSON)
- MongoDB: Product data via the official driver
- Redis: A Database for caching and serving data quickly in a fast-paced world
- EJS: Server-rendered HTML views
- Bun: Dev/test runtime used to execute TypeScript, install packages, and run
  tests

## API Endpoints

- GET :
  - /: redirects to /Products
  - /products: Serves the landing page of the website with products spilt into
    categories.
    - /all: Responds with all the products
      - ? : You can do queries here to filter products such as (category,
        inStock, minPrice, maxPrice)
    - /:id : serves a specific product depending on id
  - /admin : is the admin portal of website
    - /products: Serves all products available on the website with admin
      controls
- POST:
  - /admin/products: this is the route to admi side of the website
    - /add: admin can use this route to add products
    - /delete: admin can use this route to delete products
    - /update: admin can use this route to update / edit products

## Running locally

Requires [Bun](https://bun.sh).

```shell
bun install
cp .env.example .env
bun run dev
bun test
```

---

Made with :heart: by [Rajat Iangar](https://github.com/israjatiangar)

`🤖 used for frontend/ejs, git commit message and to draft this README`
