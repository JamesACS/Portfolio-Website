// Simple build monitoring script for portfolio website
const fs = require('fs');
const path = require('path');

// Check if build directory exists
const buildDir = path.join(__dirname, '..', 'out');
const publicDir = path.join(__dirname, '..', 'public');

console.log('=== Build Monitor for Portfolio Website ===');
console.log(`Current Node.js version: ${process.version}`);
console.log(`Project root: ${__dirname}/..`);

// Check package.json for engine specification
try {
  const packageJson = require('../package.json');
  console.log(`Node.js engine requirement: ${packageJson.engines?.node || 'Not specified'}`);
  
  // Check if major version is 26.x
  const nodeVersion = process.version.replace('v', '').split('.')[0];
  if (nodeVersion >= 26) {
    console.log('✅ Node.js version is compatible (26.x or higher)');
  } else {
    console.log('⚠️  Warning: Node.js version may not be compatible (should be 26.x or higher)');
  }
} catch (err) {
  console.error('Error reading package.json:', err.message);
}

// Check for key project files
const requiredFiles = [
  'next.config.js',
  'tailwind.config.js',
  'tsconfig.json',
  'package.json'
];

console.log('\n=== Required Project Files ===');
requiredFiles.forEach(file => {
  const filePath = path.join(__dirname, '..', file);
  try {
    fs.accessSync(filePath, fs.constants.F_OK);
    console.log(`✅ ${file} - Found`);
  } catch (err) {
    console.log(`❌ ${file} - Missing`);
  }
});

// Check if build artifacts exist
console.log('\n=== Build Artifacts ===');
try {
  fs.accessSync(buildDir, fs.constants.F_OK);
  console.log('✅ Build directory exists');
} catch (err) {
  console.log('⚠️  Build directory does not exist (expected for dev)');
}

try {
  fs.accessSync(publicDir, fs.constants.F_OK);
  console.log('✅ Public directory exists');
} catch (err) {
  console.log('⚠️  Public directory does not exist');
}

console.log('\n=== Monitoring Status ===');
console.log('Build monitoring script is running successfully');
console.log('To test build: npm run build');
console.log('To start dev server: npm run dev');

// Exit with success code
process.exit(0);