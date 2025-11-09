#!/bin/bash

# Colors for output
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
BLUE='\033[0;34m'
NC='\033[0m' # No Color

echo -e "${GREEN}🚀 Starting Vitta Gems Backend Services (Production)...${NC}"

# Build all services first
echo -e "${BLUE}🔨 Building all services...${NC}"
npm run build

if [ $? -ne 0 ]; then
    echo -e "${RED}❌ Build failed. Exiting...${NC}"
    exit 1
fi

# Start with PM2
echo -e "${GREEN}🚀 Starting services with PM2...${NC}"
pm2 start ecosystem.config.js

echo -e "${GREEN}✅ All services started with PM2!${NC}"
echo ""
echo -e "${BLUE}📋 Service Status:${NC}"
pm2 status

echo ""
echo -e "${BLUE}🔗 Access URLs:${NC}"
echo "• Gateway:       ${YELLOW}http://localhost:5070${NC}"
echo "• Documentation: ${YELLOW}http://localhost:5070/docs/v1/docs${NC}"
echo "• Health Check:  ${YELLOW}http://localhost:5070/health${NC}"
echo ""
echo -e "${BLUE}📝 Management:${NC}"
echo "• View logs:     ${YELLOW}pm2 logs${NC}"
echo "• Stop services: ${YELLOW}pm2 stop all${NC}"
echo "• Restart:       ${YELLOW}pm2 restart all${NC}"