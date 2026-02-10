/**
 * Wassel Favicon Generation Script
 * 
 * This script provides instructions and utilities for generating
 * all required favicon formats from your Wassel logo.
 * 
 * Prerequisites:
 * - Your Wassel logo as a square PNG (at least 512x512px)
 * - Node.js installed
 * - sharp package (optional): npm install sharp
 */

const fs = require('fs');
const path = require('path');

console.log('🎨 Wassel Favicon Generator\n');
console.log('================================================\n');

// Check if sharp is installed
let sharp;
try {
  sharp = require('sharp');
  console.log('✅ Sharp library detected - can generate icons automatically\n');
} catch (e) {
  console.log('⚠️  Sharp library not found');
  console.log('   Install it with: npm install sharp\n');
  console.log('   Or use online tools instead:\n');
  console.log('   🌐 https://realfavicongenerator.net');
  console.log('   🌐 https://favicon.io/favicon-converter/\n');
}

// Required icon sizes
const ICON_SIZES = [
  { size: 16, name: 'favicon-16x16.png', description: 'Browser tab (small)' },
  { size: 32, name: 'favicon-32x32.png', description: 'Browser tab (standard)' },
  { size: 180, name: 'apple-touch-icon.png', description: 'iOS home screen' },
  { size: 192, name: 'icon-192.png', description: 'PWA icon (standard)' },
  { size: 512, name: 'icon-512.png', description: 'PWA icon (large)' }
];

console.log('📋 Required Icon Sizes:\n');
ICON_SIZES.forEach(({ size, name, description }) => {
  console.log(`   ${size}x${size}px → /public/${name}`);
  console.log(`               ${description}\n`);
});

console.log('================================================\n');

// If sharp is available, offer to generate icons
if (sharp) {
  console.log('🚀 To generate icons automatically:\n');
  console.log('1. Place your Wassel logo as: /public/wassel-logo-source.png');
  console.log('   (Make sure it\'s square and at least 512x512px)\n');
  console.log('2. Run: node scripts/generate-favicons.js --generate\n');
  console.log('================================================\n');
}

// Check if we should generate
const shouldGenerate = process.argv.includes('--generate');

if (shouldGenerate && sharp) {
  generateIcons();
} else if (shouldGenerate && !sharp) {
  console.log('❌ Cannot generate icons without sharp library');
  console.log('   Install it with: npm install sharp\n');
  process.exit(1);
} else {
  console.log('💡 Manual Generation Steps:\n');
  console.log('Using Figma/Photoshop/GIMP:\n');
  console.log('1. Open your Wassel logo');
  console.log('2. For each size above:');
  console.log('   - Resize canvas to exact size (keep logo centered)');
  console.log('   - Export as PNG');
  console.log('   - Save to /public/ with the exact filename\n');
  console.log('3. For favicon.ico:');
  console.log('   - Visit https://convertico.com');
  console.log('   - Upload favicon-32x32.png');
  console.log('   - Download and save as /public/favicon.ico\n');
  console.log('================================================\n');
  console.log('✅ The SVG favicon is already working!');
  console.log('   PNG icons are only needed for:');
  console.log('   - PWA installation on mobile devices');
  console.log('   - iOS home screen shortcuts');
  console.log('   - Some older browsers\n');
}

async function generateIcons() {
  const sourcePath = path.join(__dirname, '../public/wassel-logo-source.png');
  const publicDir = path.join(__dirname, '../public');

  // Check if source file exists
  if (!fs.existsSync(sourcePath)) {
    console.log('❌ Source file not found!');
    console.log(`   Please place your logo at: ${sourcePath}\n`);
    console.log('   Requirements:');
    console.log('   - Square image (1:1 aspect ratio)');
    console.log('   - At least 512x512px');
    console.log('   - PNG format with transparency');
    console.log('   - Your Wassel logo centered\n');
    process.exit(1);
  }

  console.log('🎨 Generating icons from source...\n');

  try {
    // Generate all required sizes
    for (const { size, name, description } of ICON_SIZES) {
      const outputPath = path.join(publicDir, name);
      
      await sharp(sourcePath)
        .resize(size, size, {
          fit: 'contain',
          background: { r: 20, g: 184, b: 166, alpha: 1 } // Wassel teal
        })
        .png()
        .toFile(outputPath);
      
      console.log(`   ✅ Generated ${name} (${size}x${size}px)`);
    }

    console.log('\n✅ All PNG icons generated successfully!\n');
    console.log('Next steps:\n');
    console.log('1. Generate favicon.ico:');
    console.log('   - Visit https://convertico.com');
    console.log('   - Upload /public/favicon-32x32.png');
    console.log('   - Download as favicon.ico\n');
    console.log('2. Test in browser:');
    console.log('   - Restart dev server: npm run dev');
    console.log('   - Hard refresh: Ctrl+Shift+R');
    console.log('   - Check browser tab for icon\n');
    console.log('3. Test PWA installation:');
    console.log('   - Open on mobile device');
    console.log('   - Add to home screen');
    console.log('   - Verify icon appears correctly\n');

  } catch (error) {
    console.log('❌ Error generating icons:');
    console.log(`   ${error.message}\n`);
    console.log('Please check:');
    console.log('   - Source image is valid PNG');
    console.log('   - Image is square (width = height)');
    console.log('   - Image is at least 512x512px\n');
    process.exit(1);
  }
}

// Export for use as module
if (typeof module !== 'undefined' && module.exports) {
  module.exports = { generateIcons, ICON_SIZES };
}
