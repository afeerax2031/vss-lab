# GirlsStyle API Documentation

## Overview

The GirlsStyle platform exposes RESTful APIs across four main services.

## Base URLs

- Product Service: `http://localhost:3001`
- Auth Service: `http://localhost:3002`
- Cart Service: `http://localhost:3003`
- Order Service: `http://localhost:3004`

## Authentication

JWT Bearer tokens are required for protected endpoints:

\`\`\`
Authorization: Bearer <token>
\`\`\`

## Product Service API

### Get All Products

**Request:**
\`\`\`
GET /api/products
\`\`\`

**Response:**
\`\`\`json
[
  {
    "id": 1,
    "name": "Floral Summer Dress",
    "category": "dresses",
    "price": 49.99,
    "rating": 5,
    "image": "url",
    "description": "Beautiful floral dress"
  }
]
\`\`\`

### Get Product by ID

**Request:**
\`\`\`
GET /api/products/:id
\`\`\`

**Response:**
\`\`\`json
{
  "id": 1,
  "name": "Floral Summer Dress",
  "category": "dresses",
  "price": 49.99,
  "rating": 5,
  "image": "url",
  "description": "Beautiful floral dress"
}
\`\`\`

### Create Product

**Request:**
\`\`\`
POST /api/products
Content-Type: application/json

{
  "name": "New Product",
  "category": "dresses",
  "price": 59.99,
  "rating": 5,
  "image": "url",
  "description": "Product description"
}
\`\`\`

**Response:**
\`\`\`json
{
  "id": 9,
  "name": "New Product",
  "category": "dresses",
  "price": 59.99,
  "rating": 5,
  "image": "url",
  "description": "Product description"
}
\`\`\`

### Update Product

**Request:**
\`\`\`
PUT /api/products/:id
Content-Type: application/json

{
  "price": 69.99,
  "rating": 4
}
\`\`\`

**Response:**
\`\`\`json
{
  "id": 1,
  "name": "Floral Summer Dress",
  "category": "dresses",
  "price": 69.99,
  "rating": 4,
  "image": "url",
  "description": "Beautiful floral dress"
}
\`\`\`

### Delete Product

**Request:**
\`\`\`
DELETE /api/products/:id
\`\`\`

**Response:**
\`\`\`json
{
  "message": "Product deleted"
}
\`\`\`

## Auth Service API

### Sign Up

**Request:**
\`\`\`
POST /api/auth/signup
Content-Type: application/json

{
  "name": "Jane Doe",
  "email": "jane@example.com",
  "password": "securepassword",
  "phone": "+1 (555) 123-4567"
}
\`\`\`

**Response:**
\`\`\`json
{
  "success": true,
  "user": {
    "id": 2,
    "name": "Jane Doe",
    "email": "jane@example.com"
  },
  "token": "eyJhbGc..."
}
\`\`\`

### Login

**Request:**
\`\`\`
POST /api/auth/login
Content-Type: application/json

{
  "email": "jane@example.com",
  "password": "securepassword"
}
\`\`\`

**Response:**
\`\`\`json
{
  "success": true,
  "user": {
    "id": 2,
    "name": "Jane Doe",
    "email": "jane@example.com"
  },
  "token": "eyJhbGc..."
}
\`\`\`

### Get User Info

**Request:**
\`\`\`
GET /api/auth/user
Authorization: Bearer <token>
\`\`\`

**Response:**
\`\`\`json
{
  "id": 2,
  "name": "Jane Doe",
  "email": "jane@example.com",
  "phone": "+1 (555) 123-4567",
  "createdAt": "2025-01-15T10:30:00Z"
}
\`\`\`

### Get All Users (Admin)

**Request:**
\`\`\`
GET /api/users
\`\`\`

**Response:**
\`\`\`json
[
  {
    "id": 1,
    "name": "Demo User",
    "email": "demo@example.com",
    "phone": "+1 (555) 123-4567",
    "createdAt": "2025-01-15T10:30:00Z"
  }
]
\`\`\`

### Delete User

**Request:**
\`\`\`
DELETE /api/users/:id
\`\`\`

**Response:**
\`\`\`json
{
  "message": "User deleted"
}
\`\`\`

## Cart Service API

### Get Cart

**Request:**
\`\`\`
GET /api/cart/:userId
\`\`\`

**Response:**
\`\`\`json
{
  "id": 1234567890,
  "userId": 1,
  "items": [
    {
      "id": 1,
      "name": "Floral Summer Dress",
      "price": 49.99,
      "quantity": 2
    }
  ],
  "total": 99.98,
  "createdAt": "2025-01-15T10:30:00Z"
}
\`\`\`

### Add to Cart

**Request:**
\`\`\`
POST /api/cart/:userId
Content-Type: application/json

{
  "id": 1,
  "name": "Floral Summer Dress",
  "price": 49.99,
  "quantity": 1
}
\`\`\`

**Response:**
\`\`\`json
{
  "id": 1234567890,
  "userId": 1,
  "items": [
    {
      "id": 1,
      "name": "Floral Summer Dress",
      "price": 49.99,
      "quantity": 1
    }
  ],
  "total": 49.99,
  "createdAt": "2025-01-15T10:30:00Z"
}
\`\`\`

### Remove from Cart

**Request:**
\`\`\`
DELETE /api/cart/:userId/:productId
\`\`\`

**Response:**
\`\`\`json
{
  "id": 1234567890,
  "userId": 1,
  "items": [],
  "total": 0,
  "createdAt": "2025-01-15T10:30:00Z"
}
\`\`\`

### Clear Cart

**Request:**
\`\`\`
PUT /api/cart/:userId/clear
\`\`\`

**Response:**
\`\`\`json
{
  "message": "Cart cleared"
}
\`\`\`

### Get All Carts (Admin)

**Request:**
\`\`\`
GET /api/carts
\`\`\`

**Response:**
\`\`\`json
[
  {
    "id": 1234567890,
    "userId": 1,
    "items": [...],
    "total": 99.98,
    "createdAt": "2025-01-15T10:30:00Z"
  }
]
\`\`\`

## Order Service API

### Get All Orders

**Request:**
\`\`\`
GET /api/orders
\`\`\`

**Response:**
\`\`\`json
[
  {
    "id": 1,
    "userId": 1,
    "items": [
      {
        "id": 1,
        "name": "Floral Summer Dress",
        "price": 49.99,
        "quantity": 2
      }
    ],
    "total": 99.98,
    "status": "pending",
    "createdAt": "2025-01-15T10:30:00Z",
    "estimatedDelivery": "2025-01-22T10:30:00Z"
  }
]
\`\`\`

### Get Order by ID

**Request:**
\`\`\`
GET /api/orders/:id
\`\`\`

**Response:**
\`\`\`json
{
  "id": 1,
  "userId": 1,
  "items": [...],
  "total": 99.98,
  "status": "pending",
  "createdAt": "2025-01-15T10:30:00Z",
  "estimatedDelivery": "2025-01-22T10:30:00Z"
}
\`\`\`

### Create Order

**Request:**
\`\`\`
POST /api/orders
Content-Type: application/json

{
  "userId": 1,
  "items": [
    {
      "id": 1,
      "name": "Floral Summer Dress",
      "price": 49.99,
      "quantity": 2
    }
  ],
  "total": 99.98
}
\`\`\`

**Response:**
\`\`\`json
{
  "success": true,
  "message": "Order created successfully",
  "order": {
    "id": 1,
    "userId": 1,
    "items": [...],
    "total": 99.98,
    "status": "pending",
    "createdAt": "2025-01-15T10:30:00Z",
    "estimatedDelivery": "2025-01-22T10:30:00Z"
  }
}
\`\`\`

### Update Order Status

**Request:**
\`\`\`
PUT /api/orders/:id
Content-Type: application/json

{
  "status": "shipped"
}
\`\`\`

**Response:**
\`\`\`json
{
  "id": 1,
  "userId": 1,
  "items": [...],
  "total": 99.98,
  "status": "shipped",
  "createdAt": "2025-01-15T10:30:00Z",
  "estimatedDelivery": "2025-01-22T10:30:00Z"
}
\`\`\`

### Cancel Order

**Request:**
\`\`\`
DELETE /api/orders/:id
\`\`\`

**Response:**
\`\`\`json
{
  "message": "Order cancelled"
}
\`\`\`

## Status Codes

| Code | Meaning |
|------|---------|
| 200 | Success |
| 201 | Created |
| 400 | Bad Request |
| 401 | Unauthorized |
| 404 | Not Found |
| 500 | Server Error |

## Error Responses

\`\`\`json
{
  "error": "Error message",
  "success": false
}
\`\`\`

## Rate Limiting

Currently, no rate limiting is implemented. For production, implement:
- 100 requests per minute per IP
- 1000 requests per hour per authenticated user
