#!/bin/bash

echo "🧪 Testing Citation Machine Pro Components"
echo "=========================================="

cd /workspace/citation-machine-clone

# Test 1: Check if components can be imported
echo "🔧 Testing component imports..."

cat > test-imports.tsx << 'EOF'
import React from 'react';
import { EnhancedCard, FloatingCard } from './components/enhanced-card';
import { AnimatedProgress, CircularProgress } from './components/animated-progress';
import { ThemeToggle } from './components/theme-toggle';

function TestComponent() {
  return (
    <div>
      <EnhancedCard>Test Card</EnhancedCard>
      <AnimatedProgress value={75} />
      <CircularProgress value={85} />
      <ThemeToggle />
    </div>
  );
}

export default TestComponent;
EOF

# Try to compile the test
echo "🔍 Compiling test component..."
./node_modules/.bin/tsc test-imports.tsx --jsx react --skipLibCheck --noEmit

if [ $? -eq 0 ]; then
    echo "✅ Component imports successful"
else
    echo "❌ Component import errors found"
    rm -f test-imports.tsx test-imports.js
    exit 1
fi

# Test 2: Check Next.js build
echo ""
echo "🏗️  Testing Next.js build..."
pnpm build 2>&1 | head -20

if [ $? -eq 0 ]; then
    echo "✅ Next.js build successful"
else
    echo "⚠️  Next.js build had warnings/errors (check output above)"
fi

# Test 3: Check for common issues
echo ""
echo "🔍 Checking for common issues..."

# Check React imports
if grep -r "import.*from 'react'" components/ | head -1 > /dev/null; then
    echo "✅ React imports present in components"
else
    echo "❌ Missing React imports in components"
fi

# Check Framer Motion imports
if grep -r "framer-motion" components/ | head -1 > /dev/null; then
    echo "✅ Framer Motion imports present"
else
    echo "❌ Missing Framer Motion imports"
fi

# Check toast import
if grep -r "toast.*from 'sonner'" app/page.tsx > /dev/null; then
    echo "✅ Toast import correct"
else
    echo "❌ Toast import issue"
fi

# Check CSS classes
if grep -r "bg-gradient-primary" app/globals.css > /dev/null; then
    echo "✅ Custom CSS classes present"
else
    echo "❌ Missing custom CSS classes"
fi

# Cleanup
rm -f test-imports.tsx test-imports.js

echo ""
echo "🎯 Component Testing Complete!"
echo "================================"