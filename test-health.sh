#!/bin/bash

# Test script for the healthz endpoint
echo "Testing /healthz endpoint..."

# Make sure the server is running (you can start it with: npm run dev:server)
response=$(curl -s -w "\nHTTP_CODE:%{http_code}" http://localhost:3001/healthz)

if [[ $response == *"HTTP_CODE:200"* ]]; then
    echo "✅ Health endpoint is working!"
    echo "Response:"
    echo "$response" | sed 's/HTTP_CODE:200$//' | jq . 2>/dev/null || echo "$response" | sed 's/HTTP_CODE:200$//'
else
    echo "❌ Health endpoint failed"
    echo "$response"
fi