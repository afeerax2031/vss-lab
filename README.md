# GirlsStyle - Dockerized E-Commerce Platform

A modern, containerized e-commerce platform for girls' fashion featuring multiple microservices architecture.

## Architecture

### Services

1. **Frontend** (Port 80) - HTML/CSS/JS with pinkish theme
2. **Product Service** (Port 3001) - Product catalogue management
3. **Auth Service** (Port 3002) - User authentication & authorization
4. **Cart Service** (Port 3003) - Shopping cart management
5. **Order Service** (Port 3004) - Order processing & tracking

## Prerequisites

- Docker
- Docker Compose

## Installation & Setup

1. Clone the repository
2. Navigate to project directory
3. Run the application:

\`\`\`bash
docker-compose up -d
\`\`\`

4. Access the application at `http://localhost`

## Services Details

### Frontend
- Modern, responsive design with pink theme
- Product browsing and filtering
- Shopping cart management
- User authentication
- Order checkout

### Product Service
- RESTful API for product management
- CRUD operations for products
- Category filtering

### Auth Service
- User registration and login
- JWT token generation
- Secure password hashing (bcrypt)

### Cart Service
- Add/remove items from cart
- Cart persistence
- Total calculation

### Order Service
- Order creation and management
- Order status tracking
- Order history

## API Endpoints

### Products
- `GET /api/products` - Get all products
- `GET /api/products/:id` - Get product by ID
- `POST /api/products` - Create new product
- `PUT /api/products/:id` - Update product
- `DELETE /api/products/:id` - Delete product

### Authentication
- `POST /api/auth/signup` - User registration
- `POST /api/auth/login` - User login
- `GET /api/auth/user` - Get user info (protected)

### Cart
- `GET /api/cart/:userId` - Get user cart
- `POST /api/cart/:userId` - Add item to cart
- `DELETE /api/cart/:userId/:productId` - Remove item from cart
- `PUT /api/cart/:userId/clear` - Clear cart

### Orders
- `GET /api/orders` - Get all orders
- `GET /api/orders/:id` - Get order by ID
- `POST /api/orders` - Create new order
- `PUT /api/orders/:id` - Update order status
- `DELETE /api/orders/:id` - Cancel order

## Docker Commands

Start services:
\`\`\`bash
docker-compose up -d
\`\`\`

Stop services:
\`\`\`bash
docker-compose down
\`\`\`

View logs:
\`\`\`bash
docker-compose logs -f [service-name]
\`\`\`

Rebuild services:
\`\`\`bash
docker-compose up -d --build
\`\`\`

## Features

- Responsive design optimized for all devices
- Pink and purple color theme for girls' fashion
- Fast product loading and filtering
- Secure user authentication
- Real-time cart management
- Order tracking and history
- Containerized microservices architecture
- Easy deployment and scaling

## Future Enhancements

- Database integration (MongoDB/MySQL)
- Payment gateway integration (Stripe)
- Advanced search and filtering
- User reviews and ratings
- Wishlist functionality
- Email notifications
- Admin dashboard
- Analytics and reporting

## License

MIT

## Support

For issues or feature requests, please create an issue in the repository.
