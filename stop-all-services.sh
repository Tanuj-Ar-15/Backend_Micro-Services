#!/bin/bash

# Colors for output
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
BLUE='\033[0;34m'
NC='\033[0m' # No Color

echo -e "${YELLOW}🛑 Stopping Vitta Gems Backend Services...${NC}"

# Function to kill process on port
kill_port() {
    local port=$1
    local service_name=$2
    
    if lsof -Pi :$port -sTCP:LISTEN -t >/dev/null 2>&1; then
        echo -e "${YELLOW}🔄 Stopping $service_name on port $port...${NC}"
        lsof -ti:$port | xargs kill -9 2>/dev/null
        echo -e "${GREEN}✅ $service_name stopped${NC}"
    else
        echo -e "${BLUE}ℹ️  $service_name not running on port $port${NC}"
    fi
}

# Kill services on their ports
kill_port 4011 "Auth Service"
kill_port 4012 "Token Service" 
kill_port 4013 "Admin Service"
kill_port 4014 "Docs Service"
kill_port 4015 "Gateway Service"

# Clean up PID files
rm -f logs/*.pid 2>/dev/null

echo -e "${GREEN}🎉 All services stopped successfully!${NC}"