// Auto-seed the database if empty
import db from "./db";

const existing = db.query("SELECT COUNT(*) as count FROM products").get() as { count: number };
if (existing.count === 0) {
  const products = [
    {
      name: "Wireless Noise-Cancelling Headphones",
      description: "Premium over-ear headphones with active noise cancellation, 30-hour battery life, and crystal-clear audio. Perfect for travel and work-from-home.",
      price: 129.99,
      category: "Electronics",
      image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=600&q=80",
      stock: 45,
    },
    {
      name: "Smart Watch Pro",
      description: "Feature-packed smartwatch with health monitoring, GPS, and 7-day battery. Water-resistant up to 50m.",
      price: 199.99,
      category: "Electronics",
      image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=600&q=80",
      stock: 30,
    },
    {
      name: "Portable Bluetooth Speaker",
      description: "360° surround sound speaker with 20-hour playtime, IPX7 waterproof rating, and built-in microphone.",
      price: 59.99,
      category: "Electronics",
      image: "https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=600&q=80",
      stock: 60,
    },
    {
      name: "USB-C Hub 7-in-1",
      description: "Expand your laptop's connectivity with HDMI 4K, USB 3.0, SD card reader, and 100W PD charging.",
      price: 39.99,
      category: "Electronics",
      image: "https://images.unsplash.com/photo-1625895197185-efcec01cffe0?w=600&q=80",
      stock: 80,
    },
    {
      name: "Classic Crew-Neck Sweatshirt",
      description: "Cozy 100% cotton fleece sweatshirt, pre-shrunk and pill-resistant. Available in 8 colors.",
      price: 44.99,
      category: "Clothing",
      image: "https://images.unsplash.com/photo-1556821840-3a63f15732ce?w=600&q=80",
      stock: 120,
    },
    {
      name: "Slim-Fit Chino Pants",
      description: "Versatile slim-fit chinos crafted from stretch cotton blend. Great for office or weekend wear.",
      price: 54.99,
      category: "Clothing",
      image: "https://images.unsplash.com/photo-1624378439575-d8705ad7ae80?w=600&q=80",
      stock: 90,
    },
    {
      name: "Lightweight Running Jacket",
      description: "Wind and water resistant jacket with breathable mesh lining. Packable into its own pocket.",
      price: 79.99,
      category: "Clothing",
      image: "https://images.unsplash.com/photo-1591047139829-d91aecb6caea?w=600&q=80",
      stock: 50,
    },
    {
      name: "Merino Wool Beanie",
      description: "Soft and itch-free 100% merino wool beanie. Naturally temperature-regulating for all seasons.",
      price: 24.99,
      category: "Clothing",
      image: "https://images.unsplash.com/photo-1576871337632-b9aef4c17ab9?w=600&q=80",
      stock: 200,
    },
    {
      name: "Pour-Over Coffee Maker",
      description: "Elegant borosilicate glass pour-over brewer with reusable stainless steel filter. Brews 600ml.",
      price: 34.99,
      category: "Home & Kitchen",
      image: "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=600&q=80",
      stock: 75,
    },
    {
      name: "Ceramic Plant Pot Set",
      description: 'Set of 3 matte ceramic pots (4", 6", 8") with drainage holes and matching saucers. Minimalist design.',
      price: 29.99,
      category: "Home & Kitchen",
      image: "https://images.unsplash.com/photo-1485955900006-10f4d324d411?w=600&q=80",
      stock: 55,
    },
    {
      name: "Bamboo Cutting Board",
      description: 'Extra-large 18"×12" bamboo cutting board with juice groove, handle, and non-slip feet.',
      price: 27.99,
      category: "Home & Kitchen",
      image: "https://images.unsplash.com/photo-1606760227091-3dd870d97f1d?w=600&q=80",
      stock: 100,
    },
    {
      name: "Scented Soy Candle Set",
      description: "Set of 4 hand-poured soy wax candles in glass jars. Scents: vanilla, cedar, lavender, and citrus.",
      price: 36.99,
      category: "Home & Kitchen",
      image: "https://images.unsplash.com/photo-1602028915047-37269d1a73f7?w=600&q=80",
      stock: 85,
    },
  ];

  const insert = db.prepare(
    "INSERT INTO products (name, description, price, category, image, stock) VALUES ($name, $description, $price, $category, $image, $stock)"
  );
  const insertMany = db.transaction((items: typeof products) => {
    for (const p of items) {
      insert.run({ $name: p.name, $description: p.description, $price: p.price, $category: p.category, $image: p.image, $stock: p.stock });
    }
  });
  insertMany(products);
  console.log("Auto-seeded 12 products.");
}
