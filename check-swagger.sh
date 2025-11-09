#!/bin/bash

echo "🔍 Checking Swagger Documentation..."

# Check docs service directly
DOCS_STATUS=$(curl -s -o /dev/null -w "%{http_code}" http://localhost:4014/v1/docs)
if [ "$DOCS_STATUS" = "200" ] || [ "$DOCS_STATUS" = "301" ]; then
    echo "✅ Swagger Docs: http://localhost:4014/v1/docs (Status: $DOCS_STATUS)"
else
    echo "❌ Swagger Docs: Not available (Status: $DOCS_STATUS)"
fi

# Check through gateway
GATEWAY_STATUS=$(curl -s -o /dev/null -w "%{http_code}" http://localhost:4015/v1/docs)
if [ "$GATEWAY_STATUS" = "200" ] || [ "$GATEWAY_STATUS" = "301" ]; then
    echo "✅ Gateway Docs: http://localhost:4015/v1/docs (Status: $GATEWAY_STATUS)"
else
    echo "❌ Gateway Docs: Not available (Status: $GATEWAY_STATUS)"
fi

echo ""
echo "📚 Swagger Documentation Port: 4014"
echo "🌐 Access via Gateway: http://localhost:4015/v1/docs"
echo "🔗 Direct Access: http://localhost:4014/v1/docs"