#!/bin/bash

# Colors for output
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
BLUE='\033[0;34m'
NC='\033[0m' # No Color

echo -e "${BLUE}🔍 Vitta Gems Services Status Check${NC}"
echo ""

# Function to check service health
check_service() {
    local port=$1
    local service_name=$2
    local health_endpoint=$3
    
    if curl -s "http://localhost:$port$health_endpoint" > /dev/null 2>&1; then
        echo -e "${GREEN}✅ $service_name (Port $port) - HEALTHY${NC}"
        return 0
    else
        echo -e "${RED}❌ $service_name (Port $port) - DOWN${NC}"
        return 1
    fi
}

# Check all services
echo -e "${BLUE}📋 Service Health Status:${NC}"
echo "┌─────────────────────────────────────────────────────────────┐"

check_service 4015 "🌐 Gateway Service        " "/health"
check_service 4011 "🔐 Auth Service           " "/auth-service/v1/health"
check_service 4012 "👨💼 Admin Service          " "/admin-service/v1/health"
check_service 4013 "📊 Stable Token service      " "/token-service/v1/health"
check_service 4014 "📚 Documentation Service  " "/v1/docs"

echo "└─────────────────────────────────────────────────────────────┘"
echo ""

# Check if gateway can reach services
echo -e "${BLUE}🔗 Gateway Routing Test:${NC}"
if curl -s "http://localhost:3000/auth-service/v1/health" > /dev/null 2>&1; then
    echo -e "${GREEN}✅ Gateway → Auth Service routing works${NC}"
else
    echo -e "${RED}❌ Gateway → Auth Service routing failed${NC}"
fi

if curl -s "http://localhost:3000/admin-service/v1/health" > /dev/null 2>&1; then
    echo -e "${GREEN}✅ Gateway → Admin Service routing works${NC}"
else
    echo -e "${RED}❌ Gateway → Admin Service routing failed${NC}"
fi

if curl -s "http://localhost:3000/docs/v1/docs" > /dev/null 2>&1; then
    echo -e "${GREEN}✅ Gateway → Documentation routing works${NC}"
else
    echo -e "${RED}❌ Gateway → Documentation routing failed${NC}"
fi

echo ""
echo -e "${BLUE}🔗 Quick Access Links:${NC}"
echo "• Full API Docs: ${YELLOW}http://localhost:3000/docs/v1/docs${NC}"
echo "• Gateway Health: ${YELLOW}http://localhost:3000/health${NC}"