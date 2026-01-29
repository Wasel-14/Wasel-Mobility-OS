#!/bin/bash

#####################################################
# WASSEL APPLICATION - PRODUCTION DEPLOYMENT SCRIPT
# Version: 2.0.0
# Date: January 28, 2026
#####################################################

set -e  # Exit on any error

# Colors for output
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
BLUE='\033[0;34m'
NC='\033[0m' # No Color

# Deployment configuration
PROJECT_NAME="wassel-app"
BUILD_DIR="dist"
DEPLOY_LOG="deployment_$(date +%Y%m%d_%H%M%S).log"

echo -e "${BLUE}╔═══════════════════════════════════════════════════╗${NC}"
echo -e "${BLUE}║    WASSEL APPLICATION - DEPLOYMENT SCRIPT        ║${NC}"
echo -e "${BLUE}║              Production Ready v2.0               ║${NC}"
echo -e "${BLUE}╚═══════════════════════════════════════════════════╝${NC}"
echo ""

# Start logging
exec > >(tee -i "$DEPLOY_LOG")
exec 2>&1

echo -e "${YELLOW}📋 Starting deployment process at $(date)${NC}"
echo ""

#####################################################
# STEP 1: PRE-DEPLOYMENT CHECKS
#####################################################

echo -e "${BLUE}━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━${NC}"
echo -e "${BLUE}STEP 1: PRE-DEPLOYMENT CHECKS${NC}"
echo -e "${BLUE}━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━${NC}"

# Check if Node.js is installed
if ! command -v node &> /dev/null; then
    echo -e "${RED}❌ Node.js is not installed. Please install Node.js first.${NC}"
    exit 1
fi
echo -e "${GREEN}✓ Node.js version: $(node --version)${NC}"

# Check if npm is installed
if ! command -v npm &> /dev/null; then
    echo -e "${RED}❌ npm is not installed. Please install npm first.${NC}"
    exit 1
fi
echo -e "${GREEN}✓ npm version: $(npm --version)${NC}"

# Check if .env file exists
if [ ! -f .env ]; then
    echo -e "${RED}❌ .env file not found!${NC}"
    echo -e "${YELLOW}Please create .env file with required environment variables:${NC}"
    echo "  - VITE_SUPABASE_URL"
    echo "  - VITE_SUPABASE_ANON_KEY"
    echo "  - VITE_STRIPE_PUBLISHABLE_KEY"
    echo "  - VITE_GOOGLE_MAPS_API_KEY"
    exit 1
fi
echo -e "${GREEN}✓ Environment configuration file found${NC}"

# Validate critical environment variables
echo -e "${YELLOW}🔍 Validating environment variables...${NC}"
required_vars=("VITE_SUPABASE_URL" "VITE_SUPABASE_ANON_KEY")
missing_vars=()

for var in "${required_vars[@]}"; do
    if ! grep -q "^${var}=" .env; then
        missing_vars+=("$var")
    fi
done

if [ ${#missing_vars[@]} -gt 0 ]; then
    echo -e "${RED}❌ Missing required environment variables:${NC}"
    for var in "${missing_vars[@]}"; do
        echo "  - $var"
    done
    exit 1
fi
echo -e "${GREEN}✓ All critical environment variables present${NC}"

# Check Git status
if command -v git &> /dev/null; then
    if [ -d .git ]; then
        echo -e "${YELLOW}📊 Git status:${NC}"
        git status --short | head -n 10
        
        # Check for uncommitted changes
        if [[ -n $(git status -s) ]]; then
            echo -e "${YELLOW}⚠️  You have uncommitted changes${NC}"
            read -p "Continue with deployment? (y/n): " -n 1 -r
            echo
            if [[ ! $REPLY =~ ^[Yy]$ ]]; then
                echo -e "${RED}❌ Deployment cancelled${NC}"
                exit 1
            fi
        fi
        echo -e "${GREEN}✓ Git repository check complete${NC}"
    fi
fi

echo ""

#####################################################
# STEP 2: DEPENDENCY INSTALLATION
#####################################################

echo -e "${BLUE}━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━${NC}"
echo -e "${BLUE}STEP 2: DEPENDENCY INSTALLATION${NC}"
echo -e "${BLUE}━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━${NC}"

echo -e "${YELLOW}📦 Installing dependencies...${NC}"
npm install --legacy-peer-deps

if [ $? -eq 0 ]; then
    echo -e "${GREEN}✓ Dependencies installed successfully${NC}"
else
    echo -e "${RED}❌ Dependency installation failed${NC}"
    exit 1
fi

echo ""

#####################################################
# STEP 3: SECURITY AUDIT
#####################################################

echo -e "${BLUE}━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━${NC}"
echo -e "${BLUE}STEP 3: SECURITY AUDIT${NC}"
echo -e "${BLUE}━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━${NC}"

echo -e "${YELLOW}🔒 Running security audit...${NC}"
npm audit --production || true
echo -e "${GREEN}✓ Security audit complete${NC}"

echo ""

#####################################################
# STEP 4: PRODUCTION BUILD
#####################################################

echo -e "${BLUE}━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━${NC}"
echo -e "${BLUE}STEP 4: PRODUCTION BUILD${NC}"
echo -e "${BLUE}━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━${NC}"

# Clean previous build
if [ -d "$BUILD_DIR" ]; then
    echo -e "${YELLOW}🗑️  Cleaning previous build...${NC}"
    rm -rf "$BUILD_DIR"
fi

echo -e "${YELLOW}🔨 Building production bundle...${NC}"
npm run build

if [ $? -eq 0 ]; then
    echo -e "${GREEN}✓ Production build completed successfully${NC}"
else
    echo -e "${RED}❌ Build failed${NC}"
    exit 1
fi

# Check build size
if [ -d "$BUILD_DIR" ]; then
    BUILD_SIZE=$(du -sh "$BUILD_DIR" | cut -f1)
    echo -e "${GREEN}✓ Build directory size: ${BUILD_SIZE}${NC}"
fi

echo ""

#####################################################
# STEP 5: BUILD VERIFICATION
#####################################################

echo -e "${BLUE}━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━${NC}"
echo -e "${BLUE}STEP 5: BUILD VERIFICATION${NC}"
echo -e "${BLUE}━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━${NC}"

# Check if index.html exists
if [ ! -f "$BUILD_DIR/index.html" ]; then
    echo -e "${RED}❌ index.html not found in build directory${NC}"
    exit 1
fi
echo -e "${GREEN}✓ index.html found${NC}"

# Check for essential assets
ASSET_DIR="$BUILD_DIR/assets"
if [ -d "$ASSET_DIR" ]; then
    JS_FILES=$(find "$ASSET_DIR" -name "*.js" | wc -l)
    CSS_FILES=$(find "$ASSET_DIR" -name "*.css" | wc -l)
    echo -e "${GREEN}✓ Found ${JS_FILES} JavaScript files${NC}"
    echo -e "${GREEN}✓ Found ${CSS_FILES} CSS files${NC}"
else
    echo -e "${YELLOW}⚠️  Assets directory not found${NC}"
fi

echo ""

#####################################################
# STEP 6: DEPLOYMENT REPORT
#####################################################

echo -e "${BLUE}━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━${NC}"
echo -e "${BLUE}STEP 6: DEPLOYMENT REPORT${NC}"
echo -e "${BLUE}━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━${NC}"

cat << EOF

╔════════════════════════════════════════════════════════════╗
║              DEPLOYMENT SUMMARY                            ║
╚════════════════════════════════════════════════════════════╝

  Project:           ${PROJECT_NAME}
  Version:           2.0.0
  Build Time:        $(date)
  Node Version:      $(node --version)
  npm Version:       $(npm --version)
  Build Directory:   ${BUILD_DIR}
  Build Size:        ${BUILD_SIZE:-N/A}
  Log File:          ${DEPLOY_LOG}

╔════════════════════════════════════════════════════════════╗
║              DEPLOYMENT CHECKLIST                          ║
╚════════════════════════════════════════════════════════════╝

  ✅ Environment variables validated
  ✅ Dependencies installed
  ✅ Security audit completed
  ✅ Production build successful
  ✅ Build artifacts verified

╔════════════════════════════════════════════════════════════╗
║              NEXT STEPS                                    ║
╚════════════════════════════════════════════════════════════╝

  1. Upload ${BUILD_DIR} directory to your hosting service
  2. Configure DNS settings if needed
  3. Set up SSL certificate (recommended: Let's Encrypt)
  4. Configure environment variables on hosting platform
  5. Test production deployment thoroughly

╔════════════════════════════════════════════════════════════╗
║              HOSTING OPTIONS                               ║
╚════════════════════════════════════════════════════════════╝

  • Vercel:    vercel --prod
  • Netlify:   netlify deploy --prod --dir=${BUILD_DIR}
  • AWS S3:    aws s3 sync ${BUILD_DIR} s3://your-bucket/
  • Firebase:  firebase deploy

╔════════════════════════════════════════════════════════════╗
║              POST-DEPLOYMENT TESTING                       ║
╚════════════════════════════════════════════════════════════╝

  ☐ Test user authentication (sign up, login, logout)
  ☐ Verify ride search and booking functionality
  ☐ Test real-time tracking features
  ☐ Check payment processing (Stripe integration)
  ☐ Verify SMS/call features (Twilio integration)
  ☐ Test all 12 specialized services
  ☐ Verify bilingual support (EN/AR with RTL)
  ☐ Test responsive design on mobile devices
  ☐ Check performance metrics (Lighthouse score)
  ☐ Verify SSL certificate is active
  ☐ Monitor error logs for first 24 hours

EOF

echo -e "${GREEN}━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━${NC}"
echo -e "${GREEN}✅ DEPLOYMENT PREPARATION COMPLETE!${NC}"
echo -e "${GREEN}━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━${NC}"
echo ""
echo -e "${YELLOW}📝 Full deployment log saved to: ${DEPLOY_LOG}${NC}"
echo -e "${BLUE}🚀 Your application is ready for production deployment!${NC}"
echo ""
