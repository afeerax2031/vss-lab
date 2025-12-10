// API Base URLs
const API_BASE = "http://localhost"
const PRODUCT_SERVICE = `${API_BASE}:3001`
const AUTH_SERVICE = `${API_BASE}:3002`
const CART_SERVICE = `${API_BASE}:3003`
const ORDER_SERVICE = `${API_BASE}:3004`

// Cart state
let cart = []
let currentUser = null

// Initialize app
document.addEventListener("DOMContentLoaded", () => {
  loadProducts()
  loadCartFromLocalStorage()
  checkAuthStatus()
})

// Product Management
async function loadProducts() {
  try {
    const response = await fetch(`${PRODUCT_SERVICE}/api/products`)
    const products = await response.json()
    displayProducts(products)
  } catch (error) {
    console.error("Error loading products:", error)
  }
}

function displayProducts(products) {
  const grid = document.getElementById("productsGrid")
  grid.innerHTML = products
    .map(
      (product) => `
        <div class="product-card">
            <img src="https://www.pakstyle.pk/cdn/shop/files/party-wear-dress.jpg?v=1763181863&width=600" alt="${product.name}" class="product-image">
            <div class="product-info">
                <div class="product-category">${product.category}</div>
                <div class="product-name">${product.name}</div>
                <div class="product-rating">${"★".repeat(product.rating || 5)}</div>
                <div class="product-price">$${product.price.toFixed(2)}</div>
                <div class="product-actions">
                    <button class="btn-add-cart" onclick="addToCart(${product.id}, '${product.name}', ${product.price})">Add to Cart</button>
                    <button class="btn-favorite">♥</button>
                </div>
            </div>
        </div>
    `,
    )
    .join("")
}

function filterProducts() {
  const category = document.getElementById("categoryFilter").value
  const cards = document.querySelectorAll(".product-card")
  cards.forEach((card) => {
    if (!category || card.querySelector(".product-category").textContent === category) {
      card.style.display = ""
    } else {
      card.style.display = "none"
    }
  })
}

// Cart Management
function addToCart(id, name, price) {
  const item = cart.find((item) => item.id === id)
  if (item) {
    item.quantity++
  } else {
    cart.push({ id, name, price, quantity: 1 })
  }
  updateCart()
  showNotification(`${name} added to cart!`)
}

function updateCart() {
  saveCartToLocalStorage()
  updateCartUI()
  updateCartCount()
}

function updateCartUI() {
  const cartItems = document.getElementById("cartItems")
  if (cart.length === 0) {
    cartItems.innerHTML = '<p class="empty-cart">Your cart is empty</p>'
  } else {
    cartItems.innerHTML = cart
      .map(
        (item) => `
            <div class="cart-item">
                <img src="https://www.pakstyle.pk/cdn/shop/files/party-wear-dress.jpg?v=1763181863&width=600" alt="${item.name}" class="cart-item-image">
                <div class="cart-item-details">
                    <div class="cart-item-name">${item.name}</div>
                    <div class="cart-item-price">$${item.price.toFixed(2)}</div>
                    <div class="cart-item-qty">
                        <button onclick="decreaseQuantity(${item.id})">-</button>
                        <span>${item.quantity}</span>
                        <button onclick="increaseQuantity(${item.id})">+</button>
                        <button class="cart-item-remove" onclick="removeFromCart(${item.id})">Remove</button>
                    </div>
                </div>
            </div>
        `,
      )
      .join("")
  }
  updateCartTotal()
}

function updateCartCount() {
  const count = cart.reduce((sum, item) => sum + item.quantity, 0)
  document.getElementById("cartCount").textContent = count
}

function updateCartTotal() {
  const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0)
  document.getElementById("cartTotal").textContent = `$${total.toFixed(2)}`
}

function increaseQuantity(id) {
  const item = cart.find((item) => item.id === id)
  if (item) item.quantity++
  updateCart()
}

function decreaseQuantity(id) {
  const item = cart.find((item) => item.id === id)
  if (item && item.quantity > 1) item.quantity--
  updateCart()
}

function removeFromCart(id) {
  cart = cart.filter((item) => item.id !== id)
  updateCart()
}

function toggleCart() {
  document.getElementById("cartSidebar").classList.toggle("active")
}

function saveCartToLocalStorage() {
  localStorage.setItem("cart", JSON.stringify(cart))
}

function loadCartFromLocalStorage() {
  const savedCart = localStorage.getItem("cart")
  if (savedCart) cart = JSON.parse(savedCart)
  updateCartUI()
}

// Authentication
function showLoginModal() {
  document.getElementById("loginModal").classList.add("active")
}

function closeLoginModal() {
  document.getElementById("loginModal").classList.remove("active")
}

function showSignupModal() {
  document.getElementById("loginModal").classList.remove("active")
  document.getElementById("signupModal").classList.add("active")
}

function closeSignupModal() {
  document.getElementById("signupModal").classList.remove("active")
}

async function handleLogin(event) {
  event.preventDefault()
  const email = event.target.querySelector('input[type="email"]').value
  const password = event.target.querySelector('input[type="password"]').value

  try {
    const response = await fetch(`${AUTH_SERVICE}/api/auth/login`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email, password }),
    })
    const data = await response.json()
    if (data.success) {
      currentUser = data.user
      localStorage.setItem("token", data.token)
      closeLoginModal()
      showNotification("Logged in successfully!")
    }
  } catch (error) {
    console.error("Login error:", error)
    showNotification("Login failed", "error")
  }
}

async function handleSignup(event) {
  event.preventDefault()
  const name = event.target.querySelector('input[type="text"]').value
  const email = event.target.querySelectorAll('input[type="email"]')[0].value
  const password = event.target.querySelectorAll('input[type="password"]')[0].value

  try {
    const response = await fetch(`${AUTH_SERVICE}/api/auth/signup`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name, email, password }),
    })
    const data = await response.json()
    if (data.success) {
      closeSignupModal()
      showNotification("Account created! Please login.")
      showLoginModal()
    }
  } catch (error) {
    console.error("Signup error:", error)
    showNotification("Signup failed", "error")
  }
}

function checkAuthStatus() {
  const token = localStorage.getItem("token")
  if (token) {
    document.querySelector(".btn-auth").textContent = "Logout"
    document.querySelector(".btn-auth").onclick = logout
  }
}

function logout() {
  localStorage.removeItem("token")
  currentUser = null
  document.querySelector(".btn-auth").textContent = "Login"
  document.querySelector(".btn-auth").onclick = showLoginModal
  showNotification("Logged out successfully!")
}

// Checkout
async function proceedToCheckout() {
  if (cart.length === 0) {
    showNotification("Your cart is empty", "error")
    return
  }

  const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0)

  try {
    const response = await fetch(`${ORDER_SERVICE}/api/orders`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${localStorage.getItem("token")}`,
      },
      body: JSON.stringify({
        items: cart,
        total: total,
        userId: currentUser?.id,
      }),
    })
    const data = await response.json()
    if (data.success) {
      cart = []
      updateCart()
      toggleCart()
      showNotification("Order placed successfully!")
    }
  } catch (error) {
    console.error("Checkout error:", error)
    showNotification("Checkout failed", "error")
  }
}

// Contact Form
function handleContactSubmit(event) {
  event.preventDefault()
  showNotification("Thank you for your message!")
  event.target.reset()
}

// UI Utilities
function scrollToProducts() {
  document.getElementById("products").scrollIntoView({ behavior: "smooth" })
}

function showNotification(message, type = "success") {
  const notification = document.createElement("div")
  notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background: ${type === "success" ? "#22c55e" : "#ef4444"};
        color: white;
        padding: 1rem 2rem;
        border-radius: 8px;
        z-index: 3000;
        animation: slideIn 0.3s ease;
    `
  notification.textContent = message
  document.body.appendChild(notification)
  setTimeout(() => notification.remove(), 3000)
}
