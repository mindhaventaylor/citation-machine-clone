#!/bin/bash

echo "🚀 Citation Machine Pro - Quick Start"
echo "===================================="

# Function to install with fallback
install_deps() {
    echo "📦 Installing dependencies..."
    
    # Try pnpm first (project was originally setup with pnpm)
    if command -v pnpm > /dev/null; then
        echo "Using pnpm..."
        if pnpm install --no-frozen-lockfile; then
            echo "✅ Dependencies installed with pnpm"
            return 0
        fi
    fi
    
    # Fallback to npm
    if command -v npm > /dev/null; then
        echo "Using npm as fallback..."
        if npm install --legacy-peer-deps; then
            echo "✅ Dependencies installed with npm"
            return 0
        fi
    fi
    
    echo "❌ Failed to install dependencies"
    return 1
}

# Start the development server
start_dev() {
    echo "🔥 Starting development server..."
    
    if command -v pnpm > /dev/null; then
        echo "Using pnpm dev..."
        pnpm dev
    else
        echo "Using npm run dev..."
        npm run dev
    fi
}

# Main execution
cd "$(dirname "$0")"

echo "🔍 Current directory: $(pwd)"
echo "📋 Node version: $(node --version 2>/dev/null || echo 'Not found')"
echo "📋 NPM version: $(npm --version 2>/dev/null || echo 'Not found')"
echo "📋 PNPM version: $(pnpm --version 2>/dev/null || echo 'Not found')"

echo ""
echo "🔧 Attempting to install dependencies..."

if install_deps; then
    echo ""
    echo "✅ Installation successful! Starting development server..."
    start_dev
else
    echo ""
    echo "❌ Installation failed. Please check your Node.js version and try:"
    echo "   node --version (should be 18+)"
    echo "   npm install --legacy-peer-deps"
    echo "   npm run dev"
fi