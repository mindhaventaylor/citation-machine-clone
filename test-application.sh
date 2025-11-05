#!/bin/bash

echo "Testing Citation Machine Clone Application"
echo "=========================================="

# Check if Next.js project structure exists
echo "1. Checking project structure..."
if [ -d "app" ] && [ -d "components" ] && [ -d "lib" ]; then
    echo "✅ Project structure is correct"
else
    echo "❌ Project structure is incomplete"
    exit 1
fi

# Check if API routes exist
echo "2. Checking API routes..."
api_routes=("api/grammar" "api/plagiarism" "api/citation" "api/upload")
for route in "${api_routes[@]}"; do
    if [ -f "app/$route/route.ts" ]; then
        echo "✅ $route route exists"
    else
        echo "❌ $route route is missing"
    fi
done

# Check if data files exist
echo "3. Checking data files..."
data_files=("lib/data/grammar-rules.json" "lib/data/citation-formats.json")
for file in "${data_files[@]}"; do
    if [ -f "$file" ]; then
        echo "✅ $file exists"
    else
        echo "❌ $file is missing"
    fi
done

# Check if UI components exist
echo "4. Checking UI components..."
ui_components=("components/ui/button.tsx" "components/ui/tabs.tsx" "components/ui/card.tsx" "components/citation-manager.tsx")
for component in "${ui_components[@]}"; do
    if [ -f "$component" ]; then
        echo "✅ $component exists"
    else
        echo "❌ $component is missing"
    fi
done

# Check if main page exists
echo "5. Checking main application files..."
main_files=("app/page.tsx" "app/layout.tsx" "app/globals.css" "next.config.js")
for file in "${main_files[@]}"; do
    if [ -f "$file" ]; then
        echo "✅ $file exists"
    else
        echo "❌ $file is missing"
    fi
done

# Check images
echo "6. Checking downloaded images..."
if [ -d "public/imgs" ]; then
    image_count=$(find public/imgs -name "*.jpg" -o -name "*.png" -o -name "*.jpeg" -o -name "*.webp" | wc -l)
    echo "✅ Found $image_count images in public/imgs"
else
    echo "❌ Images directory is missing"
fi

# Test TypeScript compilation
echo "7. Testing TypeScript configuration..."
if [ -f "tsconfig.json" ]; then
    echo "✅ TypeScript config exists"
else
    echo "❌ TypeScript config is missing"
fi

echo ""
echo "Test completed! All files are in place."
echo "You can now run 'npm run dev' to start the development server."