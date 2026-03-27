# ShopMVP — E-Commerce Demo

A minimal full-stack e-commerce storefront built with **Bun**, **Elysia**, **SQLite**, **React**, **Vite**, and **Tailwind CSS v4**.

## Features

| Feature | Details |
|---|---|
| Product grid | Image, name, price, category badge — filterable by category |
| Product detail | Description, stock, adjustable quantity, add-to-cart |
| Cart sidebar | Slide-in panel, quantity controls, remove items, running total |
| Checkout | Name / email / address form with validation; no real payment |
| Order confirmation | Per-order summary page with all line items |
| Admin panel | `/admin` — add / edit / delete products; view all orders |
| Seed data | 12 products across 3 categories (Electronics, Clothing, Home & Kitchen) |

## Tech Stack

```
server/   Bun + Elysia + bun:sqlite
client/   React 19 + Vite 6 + Tailwind CSS v4 + React Router v7
```

## Getting Started

### Prerequisites

- [Bun](https://bun.sh) ≥ 1.0

### Development

Run the backend and frontend in two terminals:

```bash
# Terminal 1 — API server (http://localhost:3000)
bun run dev:server

# Terminal 2 — Vite dev server (http://localhost:5173)
bun run dev:client
```

The API is proxied from Vite to `:3000` automatically. The database is created and seeded automatically on first start.

### Production

```bash
# 1. Build the frontend
bun run build

# 2. Start the server (serves static files + API)
bun run start
```

Then open `http://localhost:3000`.

## Project Structure

```
.
├── server/
│   ├── src/
│   │   ├── index.ts      # Elysia app, all API routes
│   │   ├── db.ts         # SQLite schema + connection
│   │   └── seed-auto.ts  # Auto-seeds 12 products on first run
│   └── package.json
│
├── client/
│   ├── src/
│   │   ├── api/          # Typed fetch wrappers
│   │   ├── components/   # Navbar, CartSidebar, ProductCard
│   │   ├── context/      # CartContext (localStorage persistence)
│   │   ├── pages/        # ShopPage, ProductDetailPage, CheckoutPage,
│   │   │                 #   OrderConfirmationPage, AdminPage
│   │   └── types/        # Shared TypeScript interfaces
│   └── package.json
│
├── package.json          # Root scripts
└── README.md
```

## API Reference

| Method | Path | Description |
|--------|------|-------------|
| `GET` | `/api/products` | List products (optional `?category=`) |
| `GET` | `/api/products/:id` | Single product |
| `POST` | `/api/products` | Create product |
| `PUT` | `/api/products/:id` | Update product |
| `DELETE` | `/api/products/:id` | Delete product |
| `GET` | `/api/categories` | List distinct categories |
| `POST` | `/api/orders` | Place order |
| `GET` | `/api/orders` | List all orders (admin) |
| `GET` | `/api/orders/:id` | Single order with line items |

## Notes

- Cart state is persisted to `localStorage` and survives page reloads.
- No authentication is implemented — `/admin` is publicly accessible (demo only).
- No payment processing — the checkout form captures shipping info and records the order in SQLite.
- The database file (`shop.db`) is excluded from git via `.gitignore`.
