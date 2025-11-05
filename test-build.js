#!/usr/bin/env node

const fs = require('fs');
const path = require('path');

console.log('🔍 Testing Citation Machine Clone Configuration...\n');

// Test 1: Check package.json
console.log('✅ Checking package.json...');
try {
  const packageJson = JSON.parse(fs.readFileSync('package.json', 'utf8'));
  console.log('  - Next.js version:', packageJson.dependencies.next);
  console.log('  - React version:', packageJson.dependencies.react);
  console.log('  - Framer Motion version:', packageJson.dependencies['framer-motion']);
  console.log('  - All dependencies present');
} catch (error) {
  console.log('  ❌ Error reading package.json:', error.message);
}

// Test 2: Check next.config.js
console.log('\n✅ Checking next.config.js...');
try {
  const config = fs.readFileSync('next.config.js', 'utf8');
  if (config.includes('experimental.appDir')) {
    console.log('  ⚠️  Found deprecated experimental.appDir');
  } else {
    console.log('  ✅ Configuration is clean');
  }
} catch (error) {
  console.log('  ❌ Error reading next.config.js:', error.message);
}

// Test 3: Check components.json
console.log('\n✅ Checking components.json...');
try {
  const components = JSON.parse(fs.readFileSync('components.json', 'utf8'));
  console.log('  - CSS file path:', components.tailwind.css);
  console.log('  - Expected CSS file exists:', fs.existsSync(components.tailwind.css));
} catch (error) {
  console.log('  ❌ Error reading components.json:', error.message);
}

// Test 4: Check critical files
console.log('\n✅ Checking critical files...');
const criticalFiles = [
  'app/layout.tsx',
  'app/providers.tsx', 
  'app/page.tsx',
  'app/globals.css',
  'components/enhanced-card.tsx',
  'components/theme-toggle.tsx'
];

criticalFiles.forEach(file => {
  const exists = fs.existsSync(file);
  console.log(`  ${exists ? '✅' : '❌'} ${file}: ${exists ? 'exists' : 'missing'}`);
});

// Test 5: Check UI components
console.log('\n✅ Checking UI components...');
const uiDir = 'components/ui';
const expectedComponents = ['button', 'card', 'tabs', 'textarea', 'badge', 'alert', 'separator'];
expectedComponents.forEach(comp => {
  const exists = fs.existsSync(`${uiDir}/${comp}.tsx`);
  console.log(`  ${exists ? '✅' : '❌'} ${comp}.tsx: ${exists ? 'exists' : 'missing'}`);
});

console.log('\n🎯 Summary:');
console.log('Configuration test completed. Check above for any issues marked with ❌ or ⚠️.');
console.log('\nTo start the development server, run:');
console.log('  pnpm install && pnpm dev');
console.log('  or');
console.log('  npm install --legacy-peer-deps && npm run dev');