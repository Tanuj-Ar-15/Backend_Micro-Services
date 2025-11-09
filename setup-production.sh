#!/bin/bash

echo "🚀 Setting up Vitta Gems Backend for Production..."

# Install and build each service
services=("auth-service" "admin-service" "token-service" "docs" "gateway-service")

for service in "${services[@]}"; do
    echo "📦 Setting up $service..."
    cd $service
    npm install
    if [ -f "package.json" ] && grep -q "build" package.json; then
        npm run build
    fi
    cd ..
done

echo "✅ All services setup complete!"
echo "🚀 Starting services with PM2..."

# Start with PM2
pm2 start ecosystem.config.js

echo "🎉 Production setup complete!"
pm2 status