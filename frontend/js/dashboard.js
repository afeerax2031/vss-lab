// API URLs
const API_BASE = "http://localhost"
const PRODUCT_SERVICE = `${API_BASE}:3001`
const AUTH_SERVICE = `${API_BASE}:3002`
const CART_SERVICE = `${API_BASE}:3003`
const ORDER_SERVICE = `${API_BASE}:3004`

// State
let allProducts = []
let allUsers = []
let allCarts = []
let allOrders = []
let deleteTarget = null

// Initialize
document.addEventListener("DOMContentLoaded", () => {
  loadDashboardData()
})

// Tab Switching
function switchTab(tabName) {
  // Hide all tabs
  document.querySelectorAll(".tab-content").forEach((tab) => {
    tab.classList.remove("active")
  })

  // Remove active from nav items
  document.querySelectorAll(".nav-item").forEach((item) => {
    item.classList.remove("active")
  })

  // Show selected tab
  const tab = document.getElementById(`tab-${tabName}`)
  if (tab) {
    tab.classList.add("active")
  }

  // Mark nav item as active
  document.querySelector(`[data-tab="${tabName}"]`).classList.add("active")

  // Update page title
  const titles = {
    home: "Dashboard Home",
    products: "Product Management",
    users: "User Management",
    carts: "Shopping Carts",
    orders: "Order Management",
  }
  document.getElementById("pageTitle").textContent = titles[tabName] || "Dashboard"

  // Load data for the tab
  if (tabName === "products" && allProducts.length === 0) loadProducts()
  if (tabName === "users" && allUsers.length === 0) loadUsers()
  if (tabName === "carts" && allCarts.length === 0) loadCarts()
  if (tabName === "orders" && allOrders.length === 0) loadOrders()
}

// Load all dashboard data
async function loadDashboardData() {
  try {
    await Promise.all([loadProducts(), loadUsers(), loadCarts(), loadOrders()])
    updateDashboardStats()
  } catch (error) {
    console.error("Error loading dashboard data:", error)
  }
}

// Product Functions
async function loadProducts() {
  try {
    const response = await fetch(`${PRODUCT_SERVICE}/api/products`)
    allProducts = await response.json()
    displayProducts()
  } catch (error) {
    console.error("Error loading products:", error)
    showNotification("Failed to load products", "error")
  }
}

function displayProducts() {
  const tbody = document.getElementById("productsTable")
  if (allProducts.length === 0) {
    tbody.innerHTML = '<tr><td colspan="6" style="text-align: center; padding: 2rem;">No products found</td></tr>'
    return
  }

  tbody.innerHTML = allProducts
    .map(
      (product) => `
    <tr>
      <td>${product.id}</td>
      <td>${product.name}</td>
      <td><span style="background: #fce7f3; color: #be185d; padding: 0.25rem 0.75rem; border-radius: 0.25rem; font-size: 0.85rem; font-weight: 600;">${product.category}</span></td>
      <td>$${product.price.toFixed(2)}</td>
      <td>${"★".repeat(product.rating || 5)}</td>
      <td>
        <button class="btn-primary btn-small" onclick="editProduct(${product.id})">Edit</button>
        <button class="btn-danger btn-small" onclick="deleteProduct(${product.id})">Delete</button>
      </td>
    </tr>
  `,
    )
    .join("")
}

function showAddProductForm() {
  document.getElementById("addProductForm").style.display = "block"
}

function cancelAddProduct() {
  document.getElementById("addProductForm").style.display = "none"
  document.querySelector("#addProductForm form").reset()
}

async function handleAddProduct(event) {
  event.preventDefault()

  const product = {
    name: document.getElementById("productName").value,
    category: document.getElementById("productCategory").value,
    price: Number.parseFloat(document.getElementById("productPrice").value),
    rating: Number.parseInt(document.getElementById("productRating").value),
    image: document.getElementById("productImage").value || "https://via.placeholder.com/200?text=Product",
    description: document.getElementById("productDescription").value,
  }

  try {
    const response = await fetch(`${PRODUCT_SERVICE}/api/products`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(product),
    })

    if (response.ok) {
      showNotification("Product added successfully!")
      cancelAddProduct()
      await loadProducts()
    }
  } catch (error) {
    console.error("Error adding product:", error)
    showNotification("Failed to add product", "error")
  }
}

function filterProducts() {
  const searchTerm = document.getElementById("productSearch").value.toLowerCase()
  const tbody = document.getElementById("productsTable")
  const rows = tbody.getElementsByTagName("tr")

  Array.from(rows).forEach((row) => {
    const text = row.textContent.toLowerCase()
    row.style.display = text.includes(searchTerm) ? "" : "none"
  })
}

function deleteProduct(id) {
  deleteTarget = { type: "product", id }
  showDeleteModal()
}

async function confirmDelete() {
  if (!deleteTarget) return

  try {
    const response = await fetch(`${PRODUCT_SERVICE}/api/products/${deleteTarget.id}`, {
      method: "DELETE",
    })

    if (response.ok) {
      showNotification("Item deleted successfully!")
      closeDeleteModal()
      if (deleteTarget.type === "product") await loadProducts()
      else if (deleteTarget.type === "user") await loadUsers()
    }
  } catch (error) {
    console.error("Error deleting item:", error)
    showNotification("Failed to delete item", "error")
  }

  deleteTarget = null
}

// User Functions
async function loadUsers() {
  try {
    const response = await fetch(`${AUTH_SERVICE}/api/users`)
    allUsers = await response.json()
    displayUsers()
  } catch (error) {
    console.error("Error loading users:", error)
    showNotification("Failed to load users", "error")
  }
}

function displayUsers() {
  const tbody = document.getElementById("usersTable")
  if (allUsers.length === 0) {
    tbody.innerHTML = '<tr><td colspan="6" style="text-align: center; padding: 2rem;">No users found</td></tr>'
    return
  }

  tbody.innerHTML = allUsers
    .map(
      (user) => `
    <tr>
      <td>${user.id}</td>
      <td>${user.name}</td>
      <td>${user.email}</td>
      <td>${user.phone || "N/A"}</td>
      <td>${new Date(user.createdAt).toLocaleDateString()}</td>
      <td>
        <button class="btn-primary btn-small" onclick="editUser(${user.id})">Edit</button>
        <button class="btn-danger btn-small" onclick="deleteUser(${user.id})">Delete</button>
      </td>
    </tr>
  `,
    )
    .join("")
}

function showAddUserForm() {
  document.getElementById("addUserForm").style.display = "block"
}

function cancelAddUser() {
  document.getElementById("addUserForm").style.display = "none"
  document.querySelector("#addUserForm form").reset()
}

async function handleAddUser(event) {
  event.preventDefault()

  const user = {
    name: document.getElementById("userName").value,
    email: document.getElementById("userEmail").value,
    password: document.getElementById("userPassword").value,
    phone: document.getElementById("userPhone").value,
  }

  try {
    const response = await fetch(`${AUTH_SERVICE}/api/auth/signup`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(user),
    })

    if (response.ok) {
      showNotification("User added successfully!")
      cancelAddUser()
      await loadUsers()
    }
  } catch (error) {
    console.error("Error adding user:", error)
    showNotification("Failed to add user", "error")
  }
}

function filterUsers() {
  const searchTerm = document.getElementById("userSearch").value.toLowerCase()
  const tbody = document.getElementById("usersTable")
  const rows = tbody.getElementsByTagName("tr")

  Array.from(rows).forEach((row) => {
    const text = row.textContent.toLowerCase()
    row.style.display = text.includes(searchTerm) ? "" : "none"
  })
}

function deleteUser(id) {
  deleteTarget = { type: "user", id }
  showDeleteModal()
}

// Cart Functions
async function loadCarts() {
  try {
    const response = await fetch(`${CART_SERVICE}/api/carts`)
    allCarts = await response.json()
    displayCarts()
  } catch (error) {
    console.error("Error loading carts:", error)
    showNotification("Failed to load carts", "error")
  }
}

function displayCarts() {
  const grid = document.getElementById("cartsGrid")
  if (allCarts.length === 0) {
    grid.innerHTML = '<p style="grid-column: 1 / -1; text-align: center; padding: 2rem;">No active carts</p>'
    return
  }

  grid.innerHTML = allCarts
    .map(
      (cart) => `
    <div class="cart-card">
      <h3>Cart #${cart.id}</h3>
      <p><strong>User ID:</strong> ${cart.userId}</p>
      <div class="cart-items-list">
        ${cart.items
          .map(
            (item) => `
          <div class="cart-item">
            <strong>${item.name}</strong> x${item.quantity} = $${(item.price * item.quantity).toFixed(2)}
          </div>
        `,
          )
          .join("")}
      </div>
      <div class="cart-total">
        Total: $${cart.items.reduce((sum, item) => sum + item.price * item.quantity, 0).toFixed(2)}
      </div>
    </div>
  `,
    )
    .join("")
}

function filterCarts() {
  const searchTerm = document.getElementById("cartSearch").value
  const cards = document.querySelectorAll(".cart-card")

  cards.forEach((card) => {
    const userId = card.querySelector("p").textContent
    card.style.display = userId.includes(searchTerm) ? "" : "none"
  })
}

// Order Functions
async function loadOrders() {
  try {
    const response = await fetch(`${ORDER_SERVICE}/api/orders`)
    allOrders = await response.json()
    displayOrders()
  } catch (error) {
    console.error("Error loading orders:", error)
    showNotification("Failed to load orders", "error")
  }
}

function displayOrders() {
  const tbody = document.getElementById("ordersTable")
  if (allOrders.length === 0) {
    tbody.innerHTML = '<tr><td colspan="7" style="text-align: center; padding: 2rem;">No orders found</td></tr>'
    return
  }

  tbody.innerHTML = allOrders
    .map(
      (order) => `
    <tr>
      <td>#${order.id}</td>
      <td>${order.userId}</td>
      <td>$${order.total.toFixed(2)}</td>
      <td>${order.items.length}</td>
      <td><span style="background: #d1fae5; color: #065f46; padding: 0.25rem 0.75rem; border-radius: 0.25rem; font-size: 0.85rem; font-weight: 600;">${order.status || "Pending"}</span></td>
      <td>${new Date(order.createdAt).toLocaleDateString()}</td>
      <td>
        <button class="btn-primary btn-small" onclick="viewOrder(${order.id})">View</button>
      </td>
    </tr>
  `,
    )
    .join("")
}

function filterOrders() {
  const searchTerm = document.getElementById("orderSearch").value.toLowerCase()
  const tbody = document.getElementById("ordersTable")
  const rows = tbody.getElementsByTagName("tr")

  Array.from(rows).forEach((row) => {
    const text = row.textContent.toLowerCase()
    row.style.display = text.includes(searchTerm) ? "" : "none"
  })
}

// Dashboard Stats
function updateDashboardStats() {
  document.getElementById("productCount").textContent = allProducts.length
  document.getElementById("userCount").textContent = allUsers.length
  document.getElementById("cartCount").textContent = allCarts.length
  document.getElementById("orderCount").textContent = allOrders.length
}

// Modal Functions
function showDeleteModal() {
  document.getElementById("deleteModal").classList.add("active")
  document.getElementById("modalOverlay").classList.add("active")
  document.getElementById("confirmDeleteBtn").onclick = confirmDelete
}

function closeDeleteModal() {
  document.getElementById("deleteModal").classList.remove("active")
  document.getElementById("modalOverlay").classList.remove("active")
  deleteTarget = null
}

function closeAllModals() {
  closeDeleteModal()
}

// Utilities
function refreshData() {
  loadDashboardData()
  showNotification("Data refreshed!")
}

function goToHome() {
  window.location.href = "index.html"
}

function showNotification(message, type = "success") {
  const notification = document.createElement("div")
  const bgColor = type === "success" ? "#10b981" : "#ef4444"
  notification.style.cssText = `
    position: fixed;
    top: 20px;
    right: 20px;
    background: ${bgColor};
    color: white;
    padding: 1rem 2rem;
    border-radius: 0.5rem;
    z-index: 2000;
    animation: slideIn 0.3s ease;
  `
  notification.textContent = message
  document.body.appendChild(notification)
  setTimeout(() => notification.remove(), 3000)
}
