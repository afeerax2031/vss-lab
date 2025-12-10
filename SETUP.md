# GirlsStyle E-Commerce - Complete Setup Guide

## System Requirements

- Docker (v20.0+)
- Docker Compose (v1.29+)
- Git
- 2GB minimum RAM available
- 5GB disk space

## Project Structure

\`\`\`
girlsstyle-ecommerce/
├── frontend/
│   ├── index.html
│   ├── dashboard.html
│   ├── css/
│   │   ├── styles.css
│   │   └── dashboard.css
│   ├── js/
│   │   ├── app.js
│   │   └── dashboard.js
│   └── Dockerfile
├── product-service/
│   ├── server.js
│   ├── package.json
│   ├── Dockerfile
│   └── data/
├── auth-service/
│   ├── server.js
│   ├── package.json
│   ├── Dockerfile
│   └── data/
├── cart-service/
│   ├── server.js
│   ├── package.json
│   ├── Dockerfile
│   └── data/
├── order-service/
│   ├── server.js
│   ├── package.json
│   ├── Dockerfile
│   └── data/
├── docker-compose.yml
└── README.md
\`\`\`

## Quick Start

### 1. Start All Services

\`\`\`bash
docker-compose up -d
\`\`\`

Wait for 40-50 seconds for all services to initialize.

### 2. Verify Services are Running

\`\`\`bash
docker-compose ps
\`\`\`

All services should show "Up" status.

### 3. Access the Application

**Customer Frontend:** http://localhost
**Admin Dashboard:** http://localhost/dashboard.html

### 4. Stop Services

\`\`\`bash
docker-compose down
\`\`\`

## Initial Data

### Demo User
- Email: `demo@example.com`
- Password: `password123`

### Demo Products
The system comes with 8 pre-configured products:
- Floral Summer Dress - $49.99
- Pink Casual T-Shirt - $29.99
- Denim Shorts - $39.99
- Fashion Pearl Earrings - $19.99
- Casual Evening Dress - $59.99
- Floral Blouse - $34.99
- Pink Sneakers - $64.99
- Leather Crossbody Bag - $79.99

## Service URLs

| Service | URL | Port |
|---------|-----|------|
| Frontend | http://localhost | 80 |
| Product Service | http://localhost:3001 | 3001 |
| Auth Service | http://localhost:3002 | 3002 |
| Cart Service | http://localhost:3003 | 3003 |
| Order Service | http://localhost:3004 | 3004 |

## Data Files

All data is persisted in JSON files within each service container:

- `product-service/data/products.json` - Product catalogue
- `auth-service/data/users.json` - User accounts
- `cart-service/data/carts.json` - Shopping carts
- `order-service/data/orders.json` - Orders

These files are stored in Docker volumes and persist between container restarts.

## Common Tasks

### Add a New Product

1. Go to http://localhost/dashboard.html
2. Click "Products" in sidebar
3. Click "+ Add New Product"
4. Fill in product details
5. Click "Save Product"

### Create a New User

1. Go to http://localhost
2. Click "Login"
3. Click "Sign up"
4. Fill in registration form
5. Account will be created immediately

### View Orders

1. Go to http://localhost/dashboard.html
2. Click "Orders" in sidebar
3. All system orders are displayed

### Manage Users

1. Go to http://localhost/dashboard.html
2. Click "Users" in sidebar
3. View all users and manage them

## Troubleshooting

### Services Won't Start

1. Check Docker is running: `docker --version`
2. Check available ports (80, 3001-3004 must be free)
3. Check system resources: need at least 2GB RAM
4. Rebuild services: `docker-compose up -d --build`

### Data Not Persisting

1. Verify volumes exist: `docker volume ls`
2. Check volume mounts: `docker inspect girlsstyle-product-service`
3. Ensure /app/data directories exist in containers

### Port Already in Use

If port conflicts occur, modify docker-compose.yml:

\`\`\`yaml
frontend:
  ports:
    - "8080:80"  # Changed from 80:80
\`\`\`

### Connection Errors from Frontend

1. Verify all services are running: `docker-compose ps`
2. Check service health: `docker-compose logs [service-name]`
3. Ensure services are on same network: `docker network ls`
4. Test service connectivity: `docker exec frontend curl http://product-service:3001/api/products`

## Performance Tips

- Use volume mounts for faster data access
- Run `docker-compose down -v` to clean up between fresh starts
- Monitor resource usage: `docker stats`
- Enable debug logging by editing service environment variables

## Security Notes

- Change JWT_SECRET in docker-compose.yml for production
- Implement proper HTTPS/SSL for production
- Add rate limiting for API endpoints
- Validate all user inputs
- Use environment variables for sensitive data

## Development Mode

To modify code during development:

1. Edit files locally
2. Services will auto-reload (may require container restart)
3. Rebuild if dependencies change: `docker-compose up -d --build`

## Deployment

For production deployment:

1. Update docker-compose.yml with production database
2. Change JWT_SECRET to secure value
3. Enable SSL/TLS certificates
4. Use managed services for databases
5. Set up proper logging and monitoring
6. Configure backup strategy

## Support

For issues:
1. Check logs: `docker-compose logs [service-name]`
2. Review data files in volumes
3. Verify API endpoints are responding
4. Check browser console for frontend errors
