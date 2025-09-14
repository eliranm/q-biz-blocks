#!/bin/bash

echo "🚀 Setting up Q-Biz Blocks Shopify App..."

# Check if Node.js is installed
if ! command -v node &> /dev/null; then
    echo "❌ Node.js is not installed. Please install Node.js 18+ first."
    exit 1
fi

# Check Node.js version
NODE_VERSION=$(node -v | cut -d'v' -f2 | cut -d'.' -f1)
if [ "$NODE_VERSION" -lt 18 ]; then
    echo "❌ Node.js version 18+ is required. Current version: $(node -v)"
    exit 1
fi

echo "✅ Node.js $(node -v) detected"

# Install dependencies
echo "📦 Installing dependencies..."
npm install

# Install frontend dependencies
echo "📦 Installing frontend dependencies..."
cd web/frontend
npm install
cd ../..

# Create .env file if it doesn't exist
if [ ! -f .env ]; then
    echo "📝 Creating .env file..."
    cp env.example .env
    echo "⚠️  Please edit .env file with your Shopify app credentials"
    echo "   You can get these from your Shopify Partner Dashboard"
else
    echo "✅ .env file already exists"
fi

# Create database directory
mkdir -p data

echo "✅ Setup complete!"
echo ""
echo "Next steps:"
echo "1. Edit .env file with your Shopify app credentials"
echo "2. Run 'npm run dev' to start development server"
echo "3. Or run 'shopify app dev' to use Shopify CLI"
echo ""
echo "For deployment:"
echo "1. Push to GitHub"
echo "2. Connect to Vercel"
echo "3. Set environment variables in Vercel dashboard"
echo "4. Deploy!"
