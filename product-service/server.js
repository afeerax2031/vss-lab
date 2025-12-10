const express = require("express")
const cors = require("cors")
const fs = require("fs")
const path = require("path")
const app = express()

app.use(cors())
app.use(express.json())

const DATA_DIR = path.join(__dirname, "data")
const PRODUCTS_FILE = path.join(DATA_DIR, "products.json")

// Ensure data directory exists
if (!fs.existsSync(DATA_DIR)) {
  fs.mkdirSync(DATA_DIR, { recursive: true })
}

// Initialize products file with dummy data
if (!fs.existsSync(PRODUCTS_FILE)) {
  const initialProducts = [
    {
      id: 1,
      name: "Floral Summer Dress",
      category: "dresses",
      price: 49.99,
      rating: 5,
      image: "https://via.placeholder.com/200?text=Floral+Dress",
      description: "Beautiful floral printed summer dress, perfect for any occasion",
    },
    {
      id: 2,
      name: "Pink Casual T-Shirt",
      category: "tops",
      price: 29.99,
      rating: 4,
      image: "https://via.placeholder.com/200?text=Pink+Tshirt",
      description: "Comfortable and stylish pink t-shirt for everyday wear",
    },
    {
      id: 3,
      name: "Denim Shorts",
      category: "bottoms",
      price: 39.99,
      rating: 5,
      image: "https://via.placeholder.com/200?text=Denim+Shorts",
      description: "Classic denim shorts, perfect for summer",
    },
    {
      id: 4,
      name: "Fashion Pearl Earrings",
      category: "accessories",
      price: 19.99,
      rating: 5,
      image: "https://via.placeholder.com/200?text=Earrings",
      description: "Elegant pearl earrings for any outfit",
    },
    {
      id: 5,
      name: "Casual Evening Dress",
      category: "dresses",
      price: 59.99,
      rating: 4,
      image: "https://via.placeholder.com/200?text=Evening+Dress",
      description: "Elegant dress suitable for evening events",
    },
    {
      id: 6,
      name: "Floral Blouse",
      category: "tops",
      price: 34.99,
      rating: 5,
      image: "https://via.placeholder.com/200?text=Blouse",
      description: "Beautiful floral blouse with comfortable fit",
    },
    {
      id: 7,
      name: "Pink Sneakers",
      category: "footwear",
      price: 64.99,
      rating: 5,
      image: "https://via.placeholder.com/200?text=Sneakers",
      description: "Trendy pink sneakers for casual style",
    },
    {
      id: 8,
      name: "Leather Crossbody Bag",
      category: "accessories",
      price: 79.99,
      rating: 5,
      image: "https://via.placeholder.com/200?text=Bag",
      description: "Stylish leather crossbody bag",
    },
  ]
  fs.writeFileSync(PRODUCTS_FILE, JSON.stringify(initialProducts, null, 2))
}

// Helper functions
function loadProducts() {
  try {
    const data = fs.readFileSync(PRODUCTS_FILE, "utf8")
    return JSON.parse(data)
  } catch (error) {
    console.error("Error loading products:", error)
    return []
  }
}

function saveProducts(products) {
  try {
    fs.writeFileSync(PRODUCTS_FILE, JSON.stringify(products, null, 2))
  } catch (error) {
    console.error("Error saving products:", error)
  }
}

// GET all products
app.get("/api/products", (req, res) => {
  const products = loadProducts()
  res.json(products)
})

// GET product by ID
app.get("/api/products/:id", (req, res) => {
  const products = loadProducts()
  const product = products.find((p) => p.id === Number.parseInt(req.params.id))
  if (product) {
    res.json(product)
  } else {
    res.status(404).json({ error: "Product not found" })
  }
})

// POST add new product
app.post("/api/products", (req, res) => {
  const products = loadProducts()
  const newProduct = {
    id: products.length > 0 ? Math.max(...products.map((p) => p.id)) + 1 : 1,
    ...req.body,
  }
  products.push(newProduct)
  saveProducts(products)
  res.status(201).json(newProduct)
})

// PUT update product
app.put("/api/products/:id", (req, res) => {
  const products = loadProducts()
  const index = products.findIndex((p) => p.id === Number.parseInt(req.params.id))
  if (index !== -1) {
    products[index] = { ...products[index], ...req.body }
    saveProducts(products)
    res.json(products[index])
  } else {
    res.status(404).json({ error: "Product not found" })
  }
})

// DELETE product
app.delete("/api/products/:id", (req, res) => {
  const products = loadProducts()
  const filteredProducts = products.filter((p) => p.id !== Number.parseInt(req.params.id))
  saveProducts(filteredProducts)
  res.json({ message: "Product deleted" })
})

app.listen(3001, () => console.log("Product Service running on port 3001"))
