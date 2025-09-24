const express = require("express");
const path = require("path");

const app = express();

// Dummy product data
const products = [
  {
    id: 1,
    name: "Premium Cotton T-Shirt",
    brand: "Inesh Collection",
    price: 70,
    originalPrice: 100,
    image: "/images/img1.jpg",
    rating: 4.5,
    reviews: 128,
    description: "High-quality cotton t-shirt perfect for summer wear. Comfortable and breathable fabric.",
    badge: "Sale"
  },
  {
    id: 2,
    name: "Casual Hoodie",
    brand: "Inesh Collection",
    price: 120,
    originalPrice: 150,
    image: "/images/img2.webp",
    rating: 4.2,
    reviews: 89,
    description: "Comfortable hoodie for all seasons. Premium cotton blend with soft inner lining.",
    badge: "New"
  },
  {
    id: 3,
    name: "Gaming Chair",
    brand: "Inesh Collection",
    price: 250,
    originalPrice: 300,
    image: "/images/Chair.jpg",
    rating: 4.8,
    reviews: 245,
    description: "Ergonomic gaming chair with lumbar support and adjustable height.",
    badge: "Popular"
  },
  {
    id: 4,
    name: "Wireless Headphones",
    brand: "Inesh Collection",
    price: 85,
    originalPrice: 120,
    image: "/images/headphones.jpg",
    rating: 4.6,
    reviews: 156,
    description: "High-quality wireless headphones with noise cancellation.",
    badge: "Featured"
  },
  {
    id: 5,
    name: "Smart Watch",
    brand: "Inesh Collection",
    price: 199,
    originalPrice: 250,
    image: "/images/watch.jpg",
    rating: 4.4,
    reviews: 203,
    description: "Feature-rich smartwatch with health monitoring and GPS.",
    badge: "Trending"
  },
  {
    id: 6,
    name: "Laptop Backpack",
    brand: "Inesh Collection",
    price: 45,
    originalPrice: 60,
    image: "/images/backpack.jpg",
    rating: 4.3,
    reviews: 97,
    description: "Durable laptop backpack with multiple compartments and USB charging port.",
    badge: "Sale"
  }
];

// Middleware
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Template engine setup
app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));

// Static files middleware
app.use(express.static(path.join(__dirname, "public")));

// Error handling middleware
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).send('Something went wrong!');
});

// Routes
// Homepage - matches your Ecommerce.ejs file
app.get("/", (req, res) => {
  try {
    res.render("Ecommerce", { 
      products: products,
      title: "Inesh Collection - Premium E-commerce Store"
    });
  } catch (error) {
    console.error("Error rendering homepage:", error);
    res.status(500).send("Error loading homepage");
  }
});

// Shop page - matches your Shop.ejs file
app.get("/shop", (req, res) => {
  try {
    // You can add filtering, sorting logic here
    const category = req.query.category;
    const sortBy = req.query.sort;
    
    let filteredProducts = products;
    
    // Filter by category if provided
    if (category) {
      filteredProducts = products.filter(p => 
        p.name.toLowerCase().includes(category.toLowerCase())
      );
    }
    
    // Sort products
    if (sortBy === 'price-low') {
      filteredProducts.sort((a, b) => a.price - b.price);
    } else if (sortBy === 'price-high') {
      filteredProducts.sort((a, b) => b.price - a.price);
    } else if (sortBy === 'rating') {
      filteredProducts.sort((a, b) => b.rating - a.rating);
    }
    
    res.render("Shop", { 
      products: filteredProducts,
      title: "Shop - Inesh Collection",
      currentCategory: category || 'all',
      currentSort: sortBy || 'default'
    });
  } catch (error) {
    console.error("Error rendering shop page:", error);
    res.status(500).send("Error loading shop page");
  }
});

// Product detail page
app.get("/product/:id", (req, res) => {
  try {
    const productId = parseInt(req.params.id);
    const product = products.find(p => p.id === productId);
    
    if (!product) {
      return res.status(404).render("404", { 
        title: "Product Not Found",
        message: "The product you're looking for doesn't exist."
      });
    }
    
    // Related products (exclude current product)
    const relatedProducts = products
      .filter(p => p.id !== productId)
      .slice(0, 4);
    
    res.render("product", { 
      product: product,
      relatedProducts: relatedProducts,
      title: `${product.name} - Inesh Collection`
    });
  } catch (error) {
    console.error("Error rendering product page:", error);
    res.status(500).send("Error loading product page");
  }
});

// API endpoints for dynamic functionality
app.get("/api/products", (req, res) => {
  res.json(products);
});

app.get("/api/products/:id", (req, res) => {
  const product = products.find(p => p.id === parseInt(req.params.id));
  if (!product) {
    return res.status(404).json({ error: "Product not found" });
  }
  res.json(product);
});

// Search functionality
app.get("/search", (req, res) => {
  try {
    const query = req.query.q || '';
    const searchResults = products.filter(product =>
      product.name.toLowerCase().includes(query.toLowerCase()) ||
      product.description.toLowerCase().includes(query.toLowerCase()) ||
      product.brand.toLowerCase().includes(query.toLowerCase())
    );
    
    res.render("Shop", {
      products: searchResults,
      title: `Search Results for "${query}"`,
      searchQuery: query,
      currentCategory: 'search',
      currentSort: 'default'
    });
  } catch (error) {
    console.error("Error in search:", error);
    res.status(500).send("Error performing search");
  }
});

// 404 handler
app.use((req, res) => {
  res.status(404).render("404", { 
    title: "Page Not Found",
    message: "The page you're looking for doesn't exist."
  });
});

// Server startup
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`✅ Server running at http://localhost:${PORT}`);
  console.log(`📁 Views folder: ${path.join(__dirname, "views")}`);
  console.log(`📁 Public folder: ${path.join(__dirname, "public")}`);
  console.log(`🛒 Homepage: http://localhost:${PORT}/`);
  console.log(`🛍️ Shop page: http://localhost:${PORT}/shop`);
});