import { Elysia, t } from "elysia";
import { cors } from "@elysiajs/cors";
import { staticPlugin } from "@elysiajs/static";
import db from "./db";
import path from "path";

// Auto-seed on first start
import "./seed-auto";

const app = new Elysia()
  .use(cors())
  // Serve built frontend from /dist
  .use(
    staticPlugin({
      assets: path.join(import.meta.dir, "../../client/dist"),
      prefix: "/",
    })
  )

  // ─── Products ────────────────────────────────────────────────────────────────
  .get("/api/products", ({ query }) => {
    const { category } = query as { category?: string };
    if (category && category !== "All") {
      return db
        .query("SELECT * FROM products WHERE category = ? ORDER BY id")
        .all(category);
    }
    return db.query("SELECT * FROM products ORDER BY id").all();
  })

  .get("/api/products/:id", ({ params, error }) => {
    const product = db
      .query("SELECT * FROM products WHERE id = ?")
      .get(params.id);
    if (!product) return error(404, { message: "Product not found" });
    return product;
  })

  .post(
    "/api/products",
    ({ body, error }) => {
      const { name, description, price, category, image, stock } = body as {
        name: string;
        description: string;
        price: number;
        category: string;
        image: string;
        stock: number;
      };
      if (!name || !description || !price || !category || !image) {
        return error(400, { message: "Missing required fields" });
      }
      const result = db
        .query(
          "INSERT INTO products (name, description, price, category, image, stock) VALUES (?, ?, ?, ?, ?, ?) RETURNING *"
        )
        .get(name, description, price, category, image, stock ?? 100);
      return result;
    }
  )

  .put(
    "/api/products/:id",
    ({ params, body, error }) => {
      const existing = db
        .query("SELECT * FROM products WHERE id = ?")
        .get(params.id);
      if (!existing) return error(404, { message: "Product not found" });
      const { name, description, price, category, image, stock } = body as {
        name: string;
        description: string;
        price: number;
        category: string;
        image: string;
        stock: number;
      };
      const result = db
        .query(
          "UPDATE products SET name=?, description=?, price=?, category=?, image=?, stock=? WHERE id=? RETURNING *"
        )
        .get(name, description, price, category, image, stock, params.id);
      return result;
    }
  )

  .delete("/api/products/:id", ({ params, error }) => {
    const existing = db
      .query("SELECT * FROM products WHERE id = ?")
      .get(params.id);
    if (!existing) return error(404, { message: "Product not found" });
    db.query("DELETE FROM products WHERE id = ?").run(params.id);
    return { success: true };
  })

  // ─── Categories ───────────────────────────────────────────────────────────
  .get("/api/categories", () => {
    const rows = db
      .query("SELECT DISTINCT category FROM products ORDER BY category")
      .all() as { category: string }[];
    return rows.map((r) => r.category);
  })

  // ─── Orders ───────────────────────────────────────────────────────────────
  .post(
    "/api/orders",
    ({ body, error }) => {
      const { customer_name, customer_email, customer_address, items } =
        body as {
          customer_name: string;
          customer_email: string;
          customer_address: string;
          items: {
            product_id: number;
            product_name: string;
            product_price: number;
            quantity: number;
          }[];
        };

      if (!customer_name || !customer_email || !customer_address || !items?.length) {
        return error(400, { message: "Missing required fields" });
      }

      const total = items.reduce(
        (sum, i) => sum + i.product_price * i.quantity,
        0
      );

      const placeOrder = db.transaction(() => {
        const order = db
          .query(
            "INSERT INTO orders (customer_name, customer_email, customer_address, total) VALUES (?, ?, ?, ?) RETURNING *"
          )
          .get(customer_name, customer_email, customer_address, total) as {
          id: number;
          [key: string]: unknown;
        };

        const insertItem = db.prepare(
          "INSERT INTO order_items (order_id, product_id, product_name, product_price, quantity) VALUES (?, ?, ?, ?, ?)"
        );
        for (const item of items) {
          insertItem.run(
            order.id,
            item.product_id,
            item.product_name,
            item.product_price,
            item.quantity
          );
        }
        return order;
      });

      return placeOrder();
    }
  )

  .get("/api/orders", () => {
    const orders = db
      .query("SELECT * FROM orders ORDER BY created_at DESC")
      .all() as { id: number; [key: string]: unknown }[];
    return orders.map((order) => ({
      ...order,
      items: db
        .query("SELECT * FROM order_items WHERE order_id = ?")
        .all(order.id),
    }));
  })

  .get("/api/orders/:id", ({ params, error }) => {
    const order = db
      .query("SELECT * FROM orders WHERE id = ?")
      .get(params.id) as { id: number; [key: string]: unknown } | null;
    if (!order) return error(404, { message: "Order not found" });
    const items = db
      .query("SELECT * FROM order_items WHERE order_id = ?")
      .all(order.id);
    return { ...order, items };
  })

  // ─── SPA fallback ─────────────────────────────────────────────────────────
  .get("*", () =>
    Bun.file(path.join(import.meta.dir, "../../client/dist/index.html"))
  )

  .listen(3000);

console.log(`Shop running at http://localhost:${app.server?.port}`);
