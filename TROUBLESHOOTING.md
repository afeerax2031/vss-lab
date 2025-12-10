# GirlsStyle Troubleshooting Guide

## Common Issues

### Issue: Services Won't Start

**Symptoms:** `docker-compose up -d` fails or services crash immediately

**Solutions:**
1. Ensure Docker daemon is running:
   \`\`\`bash
   docker --version
   \`\`\`

2. Free up required ports (80, 3001-3004):
   \`\`\`bash
   # Linux/Mac
   lsof -i :80
   lsof -i :3001
   
   # Windows
   netstat -ano | findstr :80
   \`\`\`

3. Rebuild everything:
   \`\`\`bash
   docker-compose down -v
   docker-compose up -d --build
   \`\`\`

### Issue: Frontend Can't Connect to Services

**Symptoms:** API calls fail, blank pages, console errors

**Solutions:**
1. Verify all services are running:
   \`\`\`bash
   docker-compose ps
   \`\`\`

2. Check service logs:
   \`\`\`bash
   docker-compose logs product-service
   docker-compose logs auth-service
   \`\`\`

3. Test connectivity from frontend:
   \`\`\`bash
   docker exec girlsstyle-frontend curl http://product-service:3001/api/products
   \`\`\`

4. Verify network:
   \`\`\`bash
   docker network inspect girlsstyle-network
   \`\`\`

### Issue: Data Not Persisting

**Symptoms:** Data disappears after container restart

**Solutions:**
1. Verify volumes exist:
   \`\`\`bash
   docker volume ls | grep girlsstyle
   \`\`\`

2. Check volume mounts:
   \`\`\`bash
   docker inspect girlsstyle-product-service | grep Mounts -A 10
   \`\`\`

3. Verify data directory permissions:
   \`\`\`bash
   docker exec product-service ls -la /app/data/
   \`\`\`

### Issue: Products Not Loading

**Symptoms:** Empty product list, "Loading..." forever

**Solutions:**
1. Check product service is running:
   \`\`\`bash
   docker-compose logs product-service
   \`\`\`

2. Verify products.json exists:
   \`\`\`bash
   docker exec product-service cat /app/data/products.json
   \`\`\`

3. Test API directly:
   \`\`\`bash
   curl http://localhost:3001/api/products
   \`\`\`

### Issue: Login Fails

**Symptoms:** "Invalid credentials" error even with correct password

**Solutions:**
1. Verify user exists:
   \`\`\`bash
   docker exec auth-service cat /app/data/users.json
   \`\`\`

2. Create new test user via signup
3. Check auth service logs:
   \`\`\`bash
   docker-compose logs auth-service
   \`\`\`

### Issue: Cart Not Working

**Symptoms:** Items not staying in cart, empty after refresh

**Solutions:**
1. Check browser localStorage:
   - Open DevTools → Application → Storage → Local Storage
   - Verify cart data exists

2. Verify cart service is running:
   \`\`\`bash
   curl http://localhost:3003/api/carts
   \`\`\`

3. Clear localStorage and try again:
   \`\`\`javascript
   localStorage.clear()
   \`\`\`

### Issue: Dashboard Not Loading

**Symptoms:** Admin dashboard shows blank page or errors

**Solutions:**
1. Check dashboard.js for errors:
   - Open DevTools → Console tab
   - Look for error messages

2. Verify all services are accessible:
   \`\`\`bash
   curl http://localhost:3001/api/products
   curl http://localhost:3002/api/users
   curl http://localhost:3003/api/carts
   curl http://localhost:3004/api/orders
   \`\`\`

3. Refresh page with Ctrl+Shift+R (hard refresh)

### Issue: High Memory Usage

**Symptoms:** System slows down, Docker uses too much RAM

**Solutions:**
1. Monitor resource usage:
   \`\`\`bash
   docker stats
   \`\`\`

2. Limit memory per service in docker-compose.yml:
   \`\`\`yaml
   services:
     product-service:
       mem_limit: 512m
   \`\`\`

3. Remove unused volumes:
   \`\`\`bash
   docker volume prune
   \`\`\`

## Debug Commands

### View Logs
\`\`\`bash
# All services
docker-compose logs

# Specific service
docker-compose logs -f product-service

# Last 100 lines
docker-compose logs --tail=100 auth-service
\`\`\`

### Access Container
\`\`\`bash
# Interactive shell
docker exec -it product-service sh

# Run command
docker exec product-service cat /app/data/products.json
\`\`\`

### Network Testing
\`\`\`bash
# From frontend container
docker exec girlsstyle-frontend curl http://product-service:3001/api/products

# Check DNS resolution
docker exec girlsstyle-frontend nslookup product-service
\`\`\`

### Volume Management
\`\`\`bash
# List volumes
docker volume ls

# Inspect volume
docker volume inspect girlsstyle_product-data

# Remove volume
docker volume rm girlsstyle_product-data
\`\`\`

## Performance Issues

### Slow Response Times

1. Check container resources:
   \`\`\`bash
   docker stats
   \`\`\`

2. Restart services:
   \`\`\`bash
   docker-compose restart
   \`\`\`

3. Increase memory limit:
   \`\`\`yaml
   services:
     product-service:
       mem_limit: 1g
   \`\`\`

### Frequent Crashes

1. Check logs for errors:
   \`\`\`bash
   docker-compose logs --tail=50
   \`\`\`

2. Increase resource limits:
   \`\`\`yaml
   services:
     product-service:
       mem_limit: 1g
       cpus: '0.5'
   \`\`\`

3. Rebuild with fresh images:
   \`\`\`bash
   docker-compose down -v
   docker volume prune -f
   docker image prune -f
   docker-compose up -d --build
   \`\`\`

## Getting More Help

### Collect Debug Information

\`\`\`bash
# System info
docker --version
docker-compose --version

# Service status
docker-compose ps

# Container logs
docker-compose logs > debug.log

# Volume info
docker volume ls

# Network info
docker network ls
\`\`\`

### Further Resources

- Docker Documentation: https://docs.docker.com/
- Docker Compose: https://docs.docker.com/compose/
- GirlsStyle Repository: Check GitHub issues
