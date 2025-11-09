#!/bin/bash

echo "📋 Available logs:"
echo "1. All logs combined"
echo "2. Auth Service"
echo "3. Admin Service" 
echo "4. Documentation Service"
echo "5. Token Service"
echo "6. Gateway Service"
echo ""
read -p "Select log to view (1-6): " choice

case $choice in
    1)
        echo "📊 Viewing all logs (Ctrl+C to exit):"
        tail -f logs/*.log
        ;;
    2)
        echo "🔐 Viewing Auth Service logs (Ctrl+C to exit):"
        tail -f logs/auth-service.log
        ;;
    3)
        echo "👨💼 Viewing Admin Service logs (Ctrl+C to exit):"
        tail -f logs/admin-service.log
        ;;
    4)
        echo "📚 Viewing Documentation Service logs (Ctrl+C to exit):"
        tail -f logs/docs-service.log
        ;;
    5)
        echo "📚 Viewing Token Service logs (Ctrl+C to exit):"
        tail -f logs/token-service.log
        ;;    
    6)

        echo "🌐 Viewing Gateway Service logs (Ctrl+C to exit):"
        tail -f logs/gateway-service.log
        ;;
    *)
        echo "Invalid choice"
        ;;
esac