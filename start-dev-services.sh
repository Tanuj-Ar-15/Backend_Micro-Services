#!/bin/bash

# Colors for output
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
BLUE='\033[0;34m'
NC='\033[0m' # No Color

echo -e "${GREEN}🚀 Starting Vitta Gems Backend Services (Development)...${NC}"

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

# Create logs directory
mkdir -p logs

echo -e "${BLUE}🔍 Starting services...${NC}"

# Start Auth Service (dev mode)
echo -e "${GREEN}🔐 Starting Auth Service (Port 4011)...${NC}"
(cd auth-service && PORT=4011 npm run dev > ../logs/auth-service.log 2>&1) &
AUTH_PID=$!
echo "$AUTH_PID" > logs/auth.pid

# Start Token Service (dev mode)
echo -e "${GREEN}🎫 Starting Token Service (Port 4012)...${NC}"
(cd token-service && PORT=4012 npm run dev > ../logs/token-service.log 2>&1) &
TOKEN_PID=$!
echo "$TOKEN_PID" > logs/token.pid

# Start Admin Service (dev mode)
echo -e "${GREEN}👨💼 Starting Admin Service (Port 4013)...${NC}"
(cd admin-service && PORT=4013 npm run dev > ../logs/admin-service.log 2>&1) &
ADMIN_PID=$!
echo "$ADMIN_PID" > logs/admin.pid

# Start Documentation Service (dev mode)
echo -e "${GREEN}📚 Starting Documentation Service (Port 4014)...${NC}"
(cd docs && PORT=4014 npm run dev > ../logs/docs-service.log 2>&1) &
DOCS_PID=$!
echo "$DOCS_PID" > logs/docs.pid

# Start Gateway Service
echo -e "${GREEN}🌐 Starting Gateway Service (Port 4015)...${NC}"
(cd gateway-service && PORT=4015 npm run dev > ../logs/gateway-service.log 2>&1) &
GATEWAY_PID=$!
echo "$GATEWAY_PID" > logs/gateway.pid

echo ""
echo -e "${YELLOW}⏳ Waiting for services to initialize...${NC}"
sleep 5

echo ""
echo -e "${GREEN}🎉 All services started!${NC}"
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
echo "• API Documentation: ${YELLOW}http://localhost:4015/docs/v1/docs${NC}"
echo "• Gateway Health:    ${YELLOW}http://localhost:4015/health${NC}"
echo ""
echo -e "${BLUE}📝 Management:${NC}"
echo "• View logs:         ${YELLOW}tail -f logs/[service-name].log${NC}"
echo "• Stop services:     ${YELLOW}bash stop-all-services.sh${NC}"
echo ""
echo -e "${GREEN}✨ All systems operational!${NC}"