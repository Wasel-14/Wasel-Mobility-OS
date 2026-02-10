#!/usr/bin/env node

/**
 * Wassel App Diagnostic Script
 * Checks for common issues that prevent the app from loading
 */

const fs = require('fs');
const path = require('path');

console.log('\n🔍 Running Wassel App Diagnostics...\n');

const checks = [];
let hasErrors = false;

// Check 1: Required files exist
console.log('📁 Checking required files...');
const requiredFiles = [
  'index.html',
  'main.tsx',
  'App.tsx',
  'vite.config.ts',
  'tsconfig.json',
  'package.json',
  '.env',
  'styles/globals.css',
];

requiredFiles.forEach(file => {
  const exists = fs.existsSync(path.join(process.cwd(), file));
  const status = exists ? '✅' : '❌';
  console.log(`  ${status} ${file}`);
  if (!exists) {
    hasErrors = true;
    checks.push({ file, status: 'missing' });
  }
});

// Check 2: node_modules exists
console.log('\n📦 Checking dependencies...');
const nodeModulesExists = fs.existsSync(path.join(process.cwd(), 'node_modules'));
if (nodeModulesExists) {
  console.log('  ✅ node_modules directory exists');
  
  // Check for critical packages
  const criticalPackages = [
    'react',
    'react-dom',
    '@supabase/supabase-js',
    'lucide-react',
    'motion',
  ];
  
  criticalPackages.forEach(pkg => {
    const pkgPath = path.join(process.cwd(), 'node_modules', pkg);
    const exists = fs.existsSync(pkgPath);
    const status = exists ? '✅' : '⚠️';
    console.log(`  ${status} ${pkg}`);
    if (!exists) {
      checks.push({ package: pkg, status: 'missing' });
    }
  });
} else {
  console.log('  ❌ node_modules directory not found');
  console.log('     Run: npm install');
  hasErrors = true;
}

// Check 3: Environment variables
console.log('\n🔐 Checking environment variables...');
try {
  const envContent = fs.readFileSync(path.join(process.cwd(), '.env'), 'utf8');
  const envVars = [
    'VITE_GOOGLE_MAPS_API_KEY',
    'VITE_STRIPE_PUBLISHABLE_KEY',
    'VITE_SUPABASE_ANON_KEY',
  ];
  
  envVars.forEach(varName => {
    const exists = envContent.includes(varName);
    const hasValue = exists && envContent.match(new RegExp(`${varName}=.+`));
    const status = hasValue ? '✅' : '⚠️';
    console.log(`  ${status} ${varName}`);
    if (!hasValue) {
      checks.push({ env: varName, status: 'missing or empty' });
    }
  });
} catch (error) {
  console.log('  ❌ Cannot read .env file');
  hasErrors = true;
}

// Check 4: TypeScript configuration
console.log('\n⚙️ Checking TypeScript configuration...');
try {
  const tsconfig = JSON.parse(fs.readFileSync(path.join(process.cwd(), 'tsconfig.json'), 'utf8'));
  console.log('  ✅ tsconfig.json is valid JSON');
  
  if (tsconfig.compilerOptions?.jsx === 'react-jsx') {
    console.log('  ✅ JSX configuration correct');
  } else {
    console.log('  ⚠️ JSX configuration may be incorrect');
  }
} catch (error) {
  console.log('  ❌ tsconfig.json is invalid or missing');
  hasErrors = true;
}

// Check 5: Port availability (optional)
console.log('\n🔌 Checking default port...');
const net = require('net');
const port = 5173;

const server = net.createServer();
server.once('error', (err) => {
  if (err.code === 'EADDRINUSE') {
    console.log(`  ⚠️ Port ${port} is already in use`);
    console.log('     The dev server will use a different port');
  }
});

server.once('listening', () => {
  console.log(`  ✅ Port ${port} is available`);
  server.close();
});

server.listen(port);

// Summary
setTimeout(() => {
  console.log('\n' + '='.repeat(50));
  
  if (hasErrors) {
    console.log('❌ ERRORS FOUND - App may not load correctly\n');
    console.log('🔧 Recommended fixes:');
    
    if (!nodeModulesExists) {
      console.log('   1. Run: npm install');
    }
    
    if (checks.some(c => c.status === 'missing')) {
      console.log('   2. Recreate missing files');
    }
    
    if (checks.some(c => c.env)) {
      console.log('   3. Add missing environment variables to .env');
    }
  } else if (checks.length > 0) {
    console.log('⚠️ WARNINGS - App should load but some features may not work\n');
    checks.forEach(check => {
      if (check.package) {
        console.log(`   • Install: npm install ${check.package}`);
      }
      if (check.env) {
        console.log(`   • Add ${check.env} to .env file`);
      }
    });
  } else {
    console.log('✅ ALL CHECKS PASSED!\n');
    console.log('🚀 You can start the app with: npm run dev');
  }
  
  console.log('='.repeat(50) + '\n');
}, 100);
