#!/bin/bash

# ============================================================================
# WASSEL PERFORMANCE OPTIMIZATION DEPLOYMENT SCRIPT
# ============================================================================

set -e  # Exit on error

echo "🚀 Starting Performance Optimization Deployment..."
echo "=================================================="

# Colors for output
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
NC='\033[0m' # No Color

# Step 1: Backup existing files
echo ""
echo "${YELLOW}Step 1: Backing up existing files...${NC}"
timestamp=$(date +%Y%m%d_%H%M%S)
backup_dir="backups/performance_${timestamp}"
mkdir -p "${backup_dir}"

if [ -f "App.tsx" ]; then
    cp App.tsx "${backup_dir}/App.tsx.backup"
    echo "${GREEN}✅ Backed up App.tsx${NC}"
fi

if [ -f "vite.config.ts" ]; then
    cp vite.config.ts "${backup_dir}/vite.config.ts.backup"
    echo "${GREEN}✅ Backed up vite.config.ts${NC}"
fi

if [ -f "components/EnhancedServicesShowcase.tsx" ]; then
    cp components/EnhancedServicesShowcase.tsx "${backup_dir}/EnhancedServicesShowcase.tsx.backup"
    echo "${GREEN}✅ Backed up EnhancedServicesShowcase.tsx${NC}"
fi

echo "${GREEN}✅ Backup complete in ${backup_dir}${NC}"

# Step 2: Deploy optimized files
echo ""
echo "${YELLOW}Step 2: Deploying optimized files...${NC}"

if [ -f "App.optimized.tsx" ]; then
    cp App.optimized.tsx App.tsx
    echo "${GREEN}✅ Deployed App.optimized.tsx → App.tsx${NC}"
else
    echo "${RED}❌ App.optimized.tsx not found${NC}"
    exit 1
fi

if [ -f "vite.config.optimized.ts" ]; then
    cp vite.config.optimized.ts vite.config.ts
    echo "${GREEN}✅ Deployed vite.config.optimized.ts → vite.config.ts${NC}"
else
    echo "${RED}❌ vite.config.optimized.ts not found${NC}"
    exit 1
fi

if [ -f "components/EnhancedServicesShowcase.optimized.tsx" ]; then
    cp components/EnhancedServicesShowcase.optimized.tsx components/EnhancedServicesShowcase.tsx
    echo "${GREEN}✅ Deployed EnhancedServicesShowcase.optimized.tsx${NC}"
else
    echo "${YELLOW}⚠️  EnhancedServicesShowcase.optimized.tsx not found (optional)${NC}"
fi

# Step 3: Install dependencies
echo ""
echo "${YELLOW}Step 3: Installing performance dependencies...${NC}"

if ! npm list rollup-plugin-visualizer > /dev/null 2>&1; then
    npm install -D rollup-plugin-visualizer
    echo "${GREEN}✅ Installed rollup-plugin-visualizer${NC}"
fi

if ! npm list vite-plugin-compression2 > /dev/null 2>&1; then
    npm install -D vite-plugin-compression2
    echo "${GREEN}✅ Installed vite-plugin-compression2${NC}"
fi

# Step 4: Update package.json scripts (if needed)
echo ""
echo "${YELLOW}Step 4: Verifying package.json scripts...${NC}"

if grep -q '"performance"' package.json; then
    echo "${GREEN}✅ Performance script exists${NC}"
else
    echo "${YELLOW}⚠️  Adding performance script to package.json...${NC}"
    # This would need a JSON editor tool in production
    echo "${YELLOW}⚠️  Please manually add the performance script:${NC}"
    echo '  "performance": "lighthouse http://localhost:5173 --view"'
fi

# Step 5: Enable performance monitoring
echo ""
echo "${YELLOW}Step 5: Enabling performance monitoring...${NC}"

if ! grep -q "import './utils/performanceMonitor'" main.tsx; then
    echo "${YELLOW}⚠️  Adding performance monitor to main.tsx...${NC}"
    # Backup main.tsx
    cp main.tsx "${backup_dir}/main.tsx.backup"
    # Add import at the top of the file
    sed -i "1i import './utils/performanceMonitor';" main.tsx
    echo "${GREEN}✅ Performance monitor enabled${NC}"
else
    echo "${GREEN}✅ Performance monitor already enabled${NC}"
fi

# Step 6: Clean previous build
echo ""
echo "${YELLOW}Step 6: Cleaning previous build...${NC}"
rm -rf dist
rm -rf node_modules/.vite
echo "${GREEN}✅ Build cache cleared${NC}"

# Step 7: Build optimized bundle
echo ""
echo "${YELLOW}Step 7: Building optimized bundle...${NC}"
npm run build

if [ $? -eq 0 ]; then
    echo "${GREEN}✅ Build successful${NC}"
else
    echo "${RED}❌ Build failed${NC}"
    exit 1
fi

# Step 8: Analyze bundle
echo ""
echo "${YELLOW}Step 8: Analyzing bundle size...${NC}"

if [ -f "dist/stats.html" ]; then
    echo "${GREEN}✅ Bundle analysis complete${NC}"
    echo "${GREEN}   View report: dist/stats.html${NC}"
else
    echo "${YELLOW}⚠️  Bundle analysis not available${NC}"
fi

# Display bundle sizes
if [ -d "dist/assets" ]; then
    echo ""
    echo "📦 Bundle Sizes:"
    echo "================"
    du -h dist/assets/*.js | sort -h | tail -10
    echo ""
    total_size=$(du -sh dist | cut -f1)
    echo "Total dist size: ${total_size}"
fi

# Step 9: Run Lighthouse audit (optional)
echo ""
read -p "${YELLOW}Run Lighthouse audit? (y/n): ${NC}" -n 1 -r
echo
if [[ $REPLY =~ ^[Yy]$ ]]; then
    echo "${YELLOW}Starting dev server for Lighthouse audit...${NC}"
    npm run preview &
    SERVER_PID=$!
    
    # Wait for server to start
    sleep 5
    
    echo "${YELLOW}Running Lighthouse audit...${NC}"
    npm run performance
    
    # Kill server
    kill $SERVER_PID
    echo "${GREEN}✅ Lighthouse audit complete${NC}"
fi

# Step 10: Summary
echo ""
echo "=================================================="
echo "${GREEN}🎉 Performance Optimization Deployment Complete!${NC}"
echo "=================================================="
echo ""
echo "📊 Summary:"
echo "  ✅ Files backed up to: ${backup_dir}"
echo "  ✅ Optimized files deployed"
echo "  ✅ Dependencies installed"
echo "  ✅ Build completed successfully"
echo "  ✅ Performance monitoring enabled"
echo ""
echo "📝 Next Steps:"
echo "  1. Review build output above"
echo "  2. Test locally: npm run preview"
echo "  3. Run performance tests"
echo "  4. Deploy to staging"
echo "  5. Monitor Core Web Vitals"
echo ""
echo "📖 Documentation:"
echo "  - Performance Audit Report: PERFORMANCE_AUDIT_REPORT.md"
echo "  - Bundle Analysis: dist/stats.html"
echo "  - Lighthouse Report: lighthouse-report.html"
echo ""
echo "${YELLOW}⚠️  Rollback if needed:${NC}"
echo "  cp ${backup_dir}/App.tsx.backup App.tsx"
echo "  cp ${backup_dir}/vite.config.ts.backup vite.config.ts"
echo "  npm run build"
echo ""
echo "${GREEN}Happy optimizing! 🚀${NC}"
