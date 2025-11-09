#!/bin/bash

# Colors for output
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
BLUE='\033[0;34m'
NC='\033[0m' # No Color

echo -e "${GREEN}🚀 Starting Vitta Gems Backend Services (Console Mode)...${NC}"

# Build services first
echo -e "${BLUE}🔨 Building services...${NC}"
npm run build

echo -e "${BLUE}🔍 Starting services with console output...${NC}"

# Function to start service in new terminal
start_service() {
    local service_dir=$1
    local service_name=$2
    local port=$3
    local command=$4
    
    echo -e "${GREEN}🚀 Starting $service_name (Port $port)...${NC}"
    gnome-terminal --title="$service_name" -- bash -c "cd $service_dir && $command; exec bash"
}

# Start services in separate terminals
start_service "auth-service" "Auth Service" "5071" "node dist/index.js"
start_service "admin-service" "Admin Service" "5072" "node dist/index.js"
start_service "token-service" "Token Service" "5073" "node dist/index.js"
start_service "docs" "Documentation Service" "5076" "node dist/index.js"
start_service "gateway-service" "Gateway Service" "5070" "node server.js"

echo ""
echo -e "${GREEN}🎉 All services started in separate terminals!${NC}"
echo ""
echo -e "${BLUE}📋 Service Status:${NC}"
echo "┌─────────────────────────────────────────────────────────────┐"
echo "│ Service                    │ Port │ URL                      │"
echo "├─────────────────────────────────────────────────────────────┤"
echo "│ 🌐 API Gateway             │ 4015 │ http://localhost:4015    │"
echo "│ 🔐 Auth Service            │ 4011 │ http://localhost:4011    │"
echo "│ 👨💼 Admin Service         │ 4013 │ http://localhost:4013   │"
echo "│ 📊 Token Service           │ 4012 │ http://localhost:4012   │"
echo "│ 📚 Documentation           │ 4014 │ http://localhost:4014    │"
echo "└─────────────────────────────────────────────────────────────┘"
echo ""
echo -e "${BLUE}🔗 Quick Links:${NC}"
echo "• API Documentation: ${YELLOW}http://localhost:4015/docs/v1/docs${NC}"
echo "• Gateway Health:    ${YELLOW}http://localhost:4015/health${NC}"
echo ""
echo -e "${BLUE}📝 Each service runs in its own terminal window${NC}"
echo -e "${YELLOW}Close terminal windows to stop individual services${NC}"