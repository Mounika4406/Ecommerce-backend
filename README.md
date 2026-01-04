# E-commerce Backend Service

This project is a backend service for an e-commerce platform built using Node.js, Express, PostgreSQL, and Prisma.  
The main focus of this system is **real-time inventory tracking**, **safe checkout**, and **dynamic pricing**, rather than simple CRUD APIs.

---

## What This Backend Does

### Product & Catalog Management
- Categories can be created and organized hierarchically.
- Products belong to categories.
- Products support multiple variants (for example: size, color).
- Each variant has its own SKU, stock, and price adjustment.

Full CRUD APIs are implemented for:
- Categories
- Products
- Variants

---

### Inventory Management
- Each product variant maintains:
  - `stockQuantity` (total physical stock)
  - `reservedQuantity` (stock held in carts)
- Available stock is calculated as:
available = stockQuantity - reservedQuantity

yaml
Copy code
- Inventory is **reserved** when an item is added to a cart.
- Inventory is **released** when:
- an item is removed from the cart
- a reservation expires
- Inventory is **permanently deducted** only after checkout.

---

### Cart & Checkout Flow
- Users can add items to a cart.
- Adding an item reserves inventory for a fixed duration.
- Cart items store a **price snapshot** so future price changes do not affect existing carts.
- Items can be updated or removed from the cart.
- Checkout:
- Runs inside a database transaction.
- Converts reserved inventory into a confirmed sale.
- Creates Order and OrderItem records.
- Deducts stock safely without overselling.

---

### Concurrency Safety
- All inventory-critical operations run inside database transactions.
- Stock availability is checked atomically to prevent race conditions.
- Overselling is prevented even under concurrent requests.

---

### Reservation Expiry (Background Job)
- A background job runs every 5 minutes.
- It finds expired cart reservations.
- Reserved inventory is released automatically.
- Implemented using a cron-based scheduler.

---

### Dynamic Pricing
- Prices are calculated dynamically based on:
- Bulk quantity discounts
- User tier discounts
- Pricing rules are applied in a predictable order.
- A detailed discount breakdown is returned.
- Final price is snapshotted when the item is added to the cart.

---

## Tech Stack
- Node.js
- Express.js
- PostgreSQL
- Prisma ORM
- node-cron

---

## How to Run the Project

```bash
npm install
npx prisma migrate dev
npm run dev
The server runs on:

arduino
Copy code
http://localhost:5000