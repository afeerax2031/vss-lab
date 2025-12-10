#!/bin/bash
# GirlsStyle Setup Script

echo "============================================"
echo "GirlsStyle E-Commerce Platform Setup"
echo "============================================"
echo ""

# Check Docker
echo "Checking Docker installation..."
if ! command -v docker &> /dev/null; then
    echo "ERROR: Docker is not installed"
    exit 1
fi
echo "✓ Docker is installed: $(docker --version)"
echo ""

# Check Docker Compose
echo "Checking Docker Compose installation..."
if ! command -v docker-compose &> /dev/null; then
    echo "ERROR: Docker Compose is not installed"
    exit 1
fi
echo "✓ Docker Compose is installed: $(docker-compose --version)"
echo ""

# Check available ports
echo "Checking required ports..."
PORTS=(80 3001 3002 3003 3004)
for PORT in "${PORTS[@]}"; do
    if lsof -i :$PORT > /dev/null 2>&1; then
        echo "WARNING: Port $PORT is already in use"
    else
        echo "✓ Port $PORT is available"
    fi
done
echo ""

# Stop existing containers
echo "Cleaning up existing containers..."
docker-compose down 2>/dev/null || true
echo "✓ Cleaned up"
echo ""

# Build and start
echo "Building and starting services..."
docker-compose up -d --build
echo ""

# Wait for services to start
echo "Waiting for services to initialize..."
sleep 40
echo ""

# Verify services
echo "Verifying services..."
if docker-compose ps | grep -q "Up"; then
    echo "✓ All services are running"
else
    echo "ERROR: Some services failed to start"
    docker-compose logs
    exit 1
fi
echo ""

echo "============================================"
echo "Setup Complete!"
echo "============================================"
echo ""
echo "Access the application:"
echo "  Frontend: http://localhost"
echo "  Admin Dashboard: http://localhost/dashboard.html"
echo ""
echo "Demo credentials:"
echo "  Email: demo@example.com"
echo "  Password: password123"
echo ""
echo "To stop services:"
echo "  docker-compose down"
echo ""
echo "To view logs:"
echo "  docker-compose logs -f"
echo ""
