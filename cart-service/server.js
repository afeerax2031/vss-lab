const express = require("express")
const cors = require("cors")
const fs = require("fs")
const path = require("path")
const app = express()

app.use(cors())
app.use(express.json())

const DATA_DIR = path.join(__dirname, "data")
const CARTS_FILE = path.join(DATA_DIR, "carts.json")

// Ensure data directory exists
if (!fs.existsSync(DATA_DIR)) {
  fs.mkdirSync(DATA_DIR, { recursive: true })
}

// Initialize carts file
if (!fs.existsSync(CARTS_FILE)) {
  fs.writeFileSync(CARTS_FILE, JSON.stringify([], null, 2))
}

function loadCarts() {
  try {
    const data = fs.readFileSync(CARTS_FILE, "utf8")
    return JSON.parse(data)
  } catch (error) {
    console.error("Error loading carts:", error)
    return []
  }
}

function saveCarts(carts) {
  try {
    fs.writeFileSync(CARTS_FILE, JSON.stringify(carts, null, 2))
  } catch (error) {
    console.error("Error saving carts:", error)
  }
}

// GET all carts (for admin dashboard)
app.get("/api/carts", (req, res) => {
  const carts = loadCarts()
  res.json(carts)
})

// GET user cart
app.get("/api/cart/:userId", (req, res) => {
  const { userId } = req.params
  const carts = loadCarts()
  const cart = carts.find((c) => c.userId === Number.parseInt(userId))
  if (cart) {
    res.json(cart)
  } else {
    res.json({ id: Date.now(), userId: Number.parseInt(userId), items: [], total: 0 })
  }
})

// POST add to cart
app.post("/api/cart/:userId", (req, res) => {
  const { userId } = req.params
  const { id, name, price, quantity } = req.body
  const carts = loadCarts()

  let cart = carts.find((c) => c.userId === Number.parseInt(userId))
  if (!cart) {
    cart = {
      id: Date.now(),
      userId: Number.parseInt(userId),
      items: [],
      createdAt: new Date().toISOString(),
    }
    carts.push(cart)
  }

  const existingItem = cart.items.find((item) => item.id === id)
  if (existingItem) {
    existingItem.quantity += quantity
  } else {
    cart.items.push({ id, name, price, quantity })
  }

  cart.total = cart.items.reduce((sum, item) => sum + item.price * item.quantity, 0)
  saveCarts(carts)
  res.json(cart)
})

// DELETE remove from cart
app.delete("/api/cart/:userId/:productId", (req, res) => {
  const { userId, productId } = req.params
  const carts = loadCarts()

  const cart = carts.find((c) => c.userId === Number.parseInt(userId))
  if (cart) {
    cart.items = cart.items.filter((item) => item.id !== Number.parseInt(productId))
    cart.total = cart.items.reduce((sum, item) => sum + item.price * item.quantity, 0)
    saveCarts(carts)
    res.json(cart)
  } else {
    res.status(404).json({ error: "Cart not found" })
  }
})

// PUT clear cart
app.put("/api/cart/:userId/clear", (req, res) => {
  let carts = loadCarts()
  carts = carts.filter((c) => c.userId !== Number.parseInt(req.params.userId))
  saveCarts(carts)
  res.json({ message: "Cart cleared" })
})

app.listen(3003, () => console.log("Cart Service running on port 3003"))
