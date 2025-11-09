#!/bin/bash

echo "🚀 Setting up TypeScript for Node.js Express Boilerplate..."

# Install dependencies
echo "📦 Installing TypeScript dependencies..."
yarn install

# Build the project
echo "🔨 Building TypeScript project..."
yarn build

# Run linting
echo "🔍 Running ESLint..."
yarn lint:fix

# Run tests
echo "🧪 Running tests..."
yarn test

echo "✅ TypeScript setup complete!"
echo ""
echo "📋 Next steps:"
echo "1. Review and update remaining .ts files for proper TypeScript syntax"
echo "2. Add type annotations where needed"
echo "3. Test your application with 'yarn dev'"
echo "4. Check the TYPESCRIPT_MIGRATION.md file for detailed migration guide"