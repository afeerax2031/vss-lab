const express = require("express")
const cors = require("cors")
const fs = require("fs")
const path = require("path")
const app = express()

app.use(cors())
app.use(express.json())

const DATA_DIR = path.join(__dirname, "data")
const ORDERS_FILE = path.join(DATA_DIR, "orders.json")

// Ensure data directory exists
if (!fs.existsSync(DATA_DIR)) {
  fs.mkdirSync(DATA_DIR, { recursive: true })
}

// Initialize orders file
if (!fs.existsSync(ORDERS_FILE)) {
  fs.writeFileSync(ORDERS_FILE, JSON.stringify([], null, 2))
}

function loadOrders() {
  try {
    const data = fs.readFileSync(ORDERS_FILE, "utf8")
    return JSON.parse(data)
  } catch (error) {
    console.error("Error loading orders:", error)
    return []
  }
}

function saveOrders(orders) {
  try {
    fs.writeFileSync(ORDERS_FILE, JSON.stringify(orders, null, 2))
  } catch (error) {
    console.error("Error saving orders:", error)
  }
}

// GET all orders
app.get("/api/orders", (req, res) => {
  const orders = loadOrders()
  res.json(orders)
})

// GET order by ID
app.get("/api/orders/:id", (req, res) => {
  const orders = loadOrders()
  const order = orders.find((o) => o.id === Number.parseInt(req.params.id))
  if (order) {
    res.json(order)
  } else {
    res.status(404).json({ error: "Order not found" })
  }
})

// POST create order
app.post("/api/orders", (req, res) => {
  const { items, total, userId } = req.body
  const orders = loadOrders()

  const order = {
    id: orders.length > 0 ? Math.max(...orders.map((o) => o.id)) + 1 : 1,
    userId,
    items,
    total,
    status: "pending",
    createdAt: new Date().toISOString(),
    estimatedDelivery: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toISOString(),
  }

  orders.push(order)
  saveOrders(orders)

  res.status(201).json({
    success: true,
    message: "Order created successfully",
    order,
  })
})

// PUT update order status
app.put("/api/orders/:id", (req, res) => {
  const orders = loadOrders()
  const index = orders.findIndex((o) => o.id === Number.parseInt(req.params.id))
  if (index !== -1) {
    orders[index] = { ...orders[index], ...req.body }
    saveOrders(orders)
    res.json(orders[index])
  } else {
    res.status(404).json({ error: "Order not found" })
  }
})

// DELETE cancel order
app.delete("/api/orders/:id", (req, res) => {
  let orders = loadOrders()
  orders = orders.filter((o) => o.id !== Number.parseInt(req.params.id))
  saveOrders(orders)
  res.json({ message: "Order cancelled" })
})

app.listen(3004, () => console.log("Order Service running on port 3004"))
