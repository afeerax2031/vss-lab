const express = require("express")
const cors = require("cors")
const bcrypt = require("bcryptjs")
const jwt = require("jsonwebtoken")
const fs = require("fs")
const path = require("path")
const app = express()

app.use(cors())
app.use(express.json())

const JWT_SECRET = "your-secret-key-change-in-production"
const DATA_DIR = path.join(__dirname, "data")
const USERS_FILE = path.join(DATA_DIR, "users.json")

// Ensure data directory exists
if (!fs.existsSync(DATA_DIR)) {
  fs.mkdirSync(DATA_DIR, { recursive: true })
}

// Initialize users file with demo data
if (!fs.existsSync(USERS_FILE)) {
  const initialUsers = [
    {
      id: 1,
      name: "Demo User",
      email: "demo@example.com",
      password: bcrypt.hashSync("password123", 10),
      phone: "+1 (555) 123-4567",
      createdAt: new Date().toISOString(),
    },
  ]
  fs.writeFileSync(USERS_FILE, JSON.stringify(initialUsers, null, 2))
}

function loadUsers() {
  try {
    const data = fs.readFileSync(USERS_FILE, "utf8")
    return JSON.parse(data)
  } catch (error) {
    console.error("Error loading users:", error)
    return []
  }
}

function saveUsers(users) {
  try {
    fs.writeFileSync(USERS_FILE, JSON.stringify(users, null, 2))
  } catch (error) {
    console.error("Error saving users:", error)
  }
}

// GET all users (for admin dashboard)
app.get("/api/users", (req, res) => {
  const users = loadUsers()
  // Remove passwords from response
  const safeUsers = users.map(({ password, ...user }) => user)
  res.json(safeUsers)
})

// POST signup
app.post("/api/auth/signup", async (req, res) => {
  const { name, email, password, phone } = req.body
  const users = loadUsers()

  if (users.find((u) => u.email === email)) {
    return res.status(400).json({ success: false, error: "User already exists" })
  }

  const hashedPassword = bcrypt.hashSync(password, 10)
  const user = {
    id: users.length > 0 ? Math.max(...users.map((u) => u.id)) + 1 : 1,
    name,
    email,
    password: hashedPassword,
    phone: phone || "",
    createdAt: new Date().toISOString(),
  }

  users.push(user)
  saveUsers(users)

  const token = jwt.sign({ id: user.id, email: user.email }, JWT_SECRET, { expiresIn: "7d" })

  res.status(201).json({
    success: true,
    user: { id: user.id, name: user.name, email: user.email },
    token,
  })
})

// POST login
app.post("/api/auth/login", (req, res) => {
  const { email, password } = req.body
  const users = loadUsers()

  const user = users.find((u) => u.email === email)
  if (!user) {
    return res.status(401).json({ success: false, error: "Invalid credentials" })
  }

  if (!bcrypt.compareSync(password, user.password)) {
    return res.status(401).json({ success: false, error: "Invalid credentials" })
  }

  const token = jwt.sign({ id: user.id, email: user.email }, JWT_SECRET, { expiresIn: "7d" })

  res.json({
    success: true,
    user: { id: user.id, name: user.name, email: user.email },
    token,
  })
})

// GET user info (protected route)
app.get("/api/auth/user", (req, res) => {
  const token = req.headers.authorization?.split(" ")[1]
  if (!token) {
    return res.status(401).json({ error: "No token provided" })
  }

  try {
    const decoded = jwt.verify(token, JWT_SECRET)
    const users = loadUsers()
    const user = users.find((u) => u.id === decoded.id)
    if (user) {
      const { password, ...safeUser } = user
      res.json(safeUser)
    } else {
      res.status(404).json({ error: "User not found" })
    }
  } catch (error) {
    res.status(401).json({ error: "Invalid token" })
  }
})

app.delete("/api/users/:id", (req, res) => {
  const users = loadUsers()
  const filteredUsers = users.filter((u) => u.id !== Number.parseInt(req.params.id))
  saveUsers(filteredUsers)
  res.json({ message: "User deleted" })
})

app.listen(3002, () => console.log("Auth Service running on port 3002"))
