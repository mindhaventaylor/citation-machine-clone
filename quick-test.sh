#!/bin/bash

echo "🧪 Quick Component Validation"
echo "============================="

cd /workspace/citation-machine-clone

# Check if all required files exist
echo "📁 Checking file structure..."
files=(
    "components/enhanced-card.tsx"
    "components/animated-progress.tsx"
    "components/circular-progress.tsx"
    "components/theme-toggle.tsx"
    "app/page.tsx"
    "app/layout.tsx"
    "app/providers.tsx"
    "app/globals.css"
    "tailwind.config.js"
)

for file in "${files[@]}"; do
    if [ -f "$file" ]; then
        echo "✅ $file exists"
    else
        echo "❌ $file missing"
    fi
done

# Check for common import errors
echo ""
echo "🔍 Checking imports..."

# EnhancedCard should have motion import
if grep -q "framer-motion" components/enhanced-card.tsx; then
    echo "✅ EnhancedCard has framer-motion"
else
    echo "❌ EnhancedCard missing framer-motion"
fi

# CircularProgress should have React import
if grep -q "import React" components/circular-progress.tsx; then
    echo "✅ CircularProgress has React import"
else
    echo "❌ CircularProgress missing React import"
fi

# Check main page imports
if grep -q "EnhancedCard.*FloatingCard" app/page.tsx; then
    echo "✅ Main page imports EnhancedCard components"
else
    echo "❌ Main page missing EnhancedCard imports"
fi

# Check toast usage
if grep -q "toast\." app/page.tsx; then
    echo "✅ Toast usage found in main page"
else
    echo "❌ Toast usage missing"
fi

echo ""
echo "🔧 TypeScript Check..."
./node_modules/.bin/tsc --noEmit 2>&1

echo ""
echo "🎉 Validation Complete!"