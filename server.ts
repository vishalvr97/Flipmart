import express from "express";
import { createServer as createViteServer } from "vite";
import Database from "better-sqlite3";
import path from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const db = new Database("ecommerce.db");

// Initialize database
db.exec(`
  CREATE TABLE IF NOT EXISTS categories (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT NOT NULL,
    image TEXT
  );

  CREATE TABLE IF NOT EXISTS products (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT NOT NULL,
    description TEXT,
    price REAL NOT NULL,
    category_id INTEGER,
    image TEXT,
    rating REAL DEFAULT 0,
    reviews_count INTEGER DEFAULT 0,
    FOREIGN KEY (category_id) REFERENCES categories (id)
  );

  CREATE TABLE IF NOT EXISTS cart (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    product_id INTEGER,
    quantity INTEGER DEFAULT 1,
    FOREIGN KEY (product_id) REFERENCES products (id)
  );
`);

// Seed data if empty
const categoryCount = db.prepare("SELECT COUNT(*) as count FROM categories").get() as { count: number };
if (categoryCount.count === 0) {
  const insertCategory = db.prepare("INSERT INTO categories (name, image) VALUES (?, ?)");
  insertCategory.run("Electronics", "https://picsum.photos/seed/electronics/200/200");
  insertCategory.run("Fashion", "https://picsum.photos/seed/fashion/200/200");
  insertCategory.run("Home & Kitchen", "https://picsum.photos/seed/home/200/200");
  insertCategory.run("Beauty", "https://picsum.photos/seed/beauty/200/200");
  insertCategory.run("Appliances", "https://picsum.photos/seed/appliances/200/200");

  const insertProduct = db.prepare("INSERT INTO products (name, description, price, category_id, image, rating, reviews_count) VALUES (?, ?, ?, ?, ?, ?, ?)");
  insertProduct.run("Premium Wireless Headphones", "High-quality sound with noise cancellation.", 299.99, 1, "https://picsum.photos/seed/headphones/400/400", 4.5, 120);
  insertProduct.run("Smart Watch Series 5", "Track your fitness and stay connected.", 199.99, 1, "https://picsum.photos/seed/watch/400/400", 4.2, 85);
  insertProduct.run("Cotton Casual Shirt", "Comfortable and stylish for everyday wear.", 24.99, 2, "https://picsum.photos/seed/shirt/400/400", 4.0, 50);
  insertProduct.run("Designer Handbag", "Elegant accessory for any occasion.", 149.99, 2, "https://picsum.photos/seed/handbag/400/400", 4.8, 30);
  insertProduct.run("Non-Stick Cookware Set", "Durable and easy to clean kitchen essentials.", 89.99, 3, "https://picsum.photos/seed/cookware/400/400", 4.6, 200);
  insertProduct.run("Professional Hair Dryer", "Fast drying with multiple heat settings.", 45.00, 4, "https://picsum.photos/seed/hairdryer/400/400", 4.3, 65);
}

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());

  // API Routes
  app.get("/api/categories", (req, res) => {
    const categories = db.prepare("SELECT * FROM categories").all();
    res.json(categories);
  });

  app.get("/api/products", (req, res) => {
    const { category, search } = req.query;
    let query = "SELECT * FROM products";
    const params = [];

    if (category || search) {
      query += " WHERE";
      if (category) {
        query += " category_id = ?";
        params.push(category);
      }
      if (search) {
        if (category) query += " AND";
        query += " name LIKE ?";
        params.push(`%${search}%`);
      }
    }

    const products = db.prepare(query).all(...params);
    res.json(products);
  });

  app.get("/api/products/:id", (req, res) => {
    const product = db.prepare("SELECT * FROM products WHERE id = ?").get(req.params.id);
    if (product) {
      res.json(product);
    } else {
      res.status(404).json({ error: "Product not found" });
    }
  });

  app.get("/api/cart", (req, res) => {
    const cartItems = db.prepare(`
      SELECT cart.id, cart.quantity, products.* 
      FROM cart 
      JOIN products ON cart.product_id = products.id
    `).all();
    res.json(cartItems);
  });

  app.post("/api/cart", (req, res) => {
    const { product_id, quantity = 1 } = req.body;
    const existing = db.prepare("SELECT * FROM cart WHERE product_id = ?").get(product_id) as any;
    
    if (existing) {
      db.prepare("UPDATE cart SET quantity = quantity + ? WHERE product_id = ?").run(quantity, product_id);
    } else {
      db.prepare("INSERT INTO cart (product_id, quantity) VALUES (?, ?)").run(product_id, quantity);
    }
    res.json({ success: true });
  });

  app.put("/api/cart/:id", (req, res) => {
    const { quantity } = req.body;
    db.prepare("UPDATE cart SET quantity = ? WHERE id = ?").run(quantity, req.params.id);
    res.json({ success: true });
  });

  app.delete("/api/cart/:id", (req, res) => {
    db.prepare("DELETE FROM cart WHERE id = ?").run(req.params.id);
    res.json({ success: true });
  });

  // Vite middleware for development
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    app.use(express.static(path.join(__dirname, "dist")));
    app.get("*", (req, res) => {
      res.sendFile(path.join(__dirname, "dist", "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
