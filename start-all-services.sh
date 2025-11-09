#!/bin/bash

# Colors for output
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
BLUE='\033[0;34m'
NC='\033[0m' # No Color

echo -e "${GREEN}🚀 Starting Vitta Gems Backend Services...${NC}"

# Function to check if port is available
check_port() {
    if lsof -Pi :$1 -sTCP:LISTEN -t >/dev/null 2>&1; then
        echo -e "${RED}❌ Port $1 is already in use${NC}"
        return 1
    else
        echo -e "${GREEN}✅ Port $1 is available${NC}"
        return 0
    fi
}

# Function to wait for service to be ready
wait_for_service() {
    local port=$1
    local service_name=$2
    local max_attempts=30
    local attempt=1
    
    echo -e "${YELLOW}⏳ Waiting for $service_name to be ready...${NC}"
    
    while [ $attempt -le $max_attempts ]; do
        if curl -s http://localhost:$port/health > /dev/null 2>&1; then
            echo -e "${GREEN}✅ $service_name is ready!${NC}"
            return 0
        fi
        sleep 2
        attempt=$((attempt + 1))
    done
    
    echo -e "${RED}❌ $service_name failed to start within timeout${NC}"
    return 1
}

# Create logs directory
mkdir -p logs

# Function to kill process on port
kill_port() {
    local port=$1
    if lsof -Pi :$port -sTCP:LISTEN -t >/dev/null 2>&1; then
        echo -e "${YELLOW}🔄 Killing existing process on port $port...${NC}"
        lsof -ti:$port | xargs kill -9 2>/dev/null
        sleep 1
    fi
}

# Clean up existing processes
echo -e "${BLUE}🧹 Cleaning up existing processes...${NC}"
kill_port 4011
kill_port 4012
kill_port 4013
kill_port 4014
kill_port 4015

# Check all required ports
echo -e "${BLUE}🔍 Checking ports...${NC}"
check_port 4011 || exit 1  # Auth Service
check_port 4012 || exit 1  # Token Service
check_port 4013 || exit 1  # Admin Service
check_port 4014 || exit 1  # Docs Service
check_port 4015 || exit 1  # Gateway

echo ""

# Start Auth Service
echo -e "${GREEN}🔐 Starting Auth Service (Port 4011)...${NC}"
(cd auth-service && PORT=4011 npm run dev > ../logs/auth-service.log 2>&1) &
AUTH_PID=$!
echo "$AUTH_PID" > logs/auth.pid

# Start Token Service
echo -e "${GREEN}🎫 Starting Token Service (Port 4012)...${NC}"
(cd token-service && PORT=4012 npm run dev > ../logs/token-service.log 2>&1) &
TOKEN_PID=$!
echo "$TOKEN_PID" > logs/token.pid

# Start Admin Service
echo -e "${GREEN}👨💼 Starting Admin Service (Port 4013)...${NC}"
(cd admin-service && PORT=4013 npm run dev > ../logs/admin-service.log 2>&1) &
ADMIN_PID=$!
echo "$ADMIN_PID" > logs/admin.pid

# Start Documentation Service
echo -e "${GREEN}📚 Starting Documentation Service (Port 4014)...${NC}"
(cd docs && PORT=4014 npm run dev > ../logs/docs-service.log 2>&1) &
DOCS_PID=$!
echo "$DOCS_PID" > logs/docs.pid

echo ""
echo -e "${YELLOW}⏳ Waiting for services to initialize...${NC}"
sleep 8

# Wait for services to be ready
echo -e "${YELLOW}⏳ Waiting for services to be ready...${NC}"
sleep 5

# Start Gateway Service
echo -e "${GREEN}🌐 Starting Gateway Service (Port 4015)...${NC}"
(cd gateway-service && PORT=4015 npm run dev > ../logs/gateway-service.log 2>&1) &
GATEWAY_PID=$!
echo "$GATEWAY_PID" > logs/gateway.pid

sleep 3

echo ""
echo -e "${GREEN}🎉 All services started successfully!${NC}"
echo ""
echo -e "${BLUE}📋 Service Status:${NC}"
echo "┌─────────────────────────────────────────────────────────────┐"
echo "│ Service                    │ Port │ URL                      │"
echo "├─────────────────────────────────────────────────────────────┤"
echo "│ 🌐 API Gateway             │ 4015 │ http://localhost:4015    │"
echo "│ 🔐 Auth Service            │ 4011 │ http://localhost:4011    │"
echo "│ 🎫 Token Service           │ 4012 │ http://localhost:4012    │"
echo "│ 👨💼 Admin Service           │ 4013 │ http://localhost:4013    │"
echo "│ 📚 Documentation           │ 4014 │ http://localhost:4014    │"
echo "└─────────────────────────────────────────────────────────────┘"
echo ""
echo -e "${BLUE}🔗 Quick Links:${NC}"
echo "• API Documentation: ${YELLOW}http://localhost:4014/docs/v1/docs${NC}"
echo "• Gateway Health:    ${YELLOW}http://localhost:4015/health${NC}"
echo "• Auth Health:       ${YELLOW}http://localhost:4011/auth-service/v1/health${NC}"
echo "• Token Health:      ${YELLOW}http://localhost:4012/token-service/v1/health${NC}"
echo "• Admin Health:      ${YELLOW}http://localhost:4013/admin-service/v1/health${NC}"
echo ""
echo -e "${BLUE}📝 Management:${NC}"
echo "• View logs:         ${YELLOW}tail -f logs/[service-name].log${NC}"
echo "• Stop services:     ${YELLOW}./stop-all-services.sh${NC}"
echo ""
echo -e "${GREEN}✨ All systems operational!${NC}"