import fs from 'fs-extra';
import path from 'path';
import { fileURLToPath } from 'url';

// Get the directory name in ESM
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Check Campus Pulse and Study Hub directories in public folder
const publicDir = path.join(__dirname, 'public');
const campusPulsePublicDir = path.join(publicDir, 'campus-pulse');
const studyHubPublicDir = path.join(publicDir, 'study-hub');

console.log('\n=== DEPLOYMENT READINESS CHECK ===');

// Check if directories exist
console.log('\nChecking directories...');
if (fs.existsSync(campusPulsePublicDir)) {
  console.log('✅ Campus Pulse directory exists');
} else {
  console.error('❌ Campus Pulse directory missing!');
}

if (fs.existsSync(studyHubPublicDir)) {
  console.log('✅ Study Hub directory exists');
} else {
  console.error('❌ Study Hub directory missing!');
}

// Check for index.html files
console.log('\nChecking index.html files...');
if (fs.existsSync(path.join(campusPulsePublicDir, 'index.html'))) {
  console.log('✅ Campus Pulse index.html exists');
} else {
  console.error('❌ Campus Pulse index.html missing!');
}

if (fs.existsSync(path.join(studyHubPublicDir, 'index.html'))) {
  console.log('✅ Study Hub index.html exists');
} else {
  console.error('❌ Study Hub index.html missing!');
}

// Check for assets and resources
console.log('\nChecking assets and resources...');
// Check Campus Pulse assets
const campusPulseAssets = fs.existsSync(path.join(campusPulsePublicDir, 'assets'));
console.log(campusPulseAssets ? '✅ Campus Pulse assets exist' : '❌ Campus Pulse assets missing!');

// Check Study Hub CSS/JS
const studyHubCss = fs.existsSync(path.join(studyHubPublicDir, 'css'));
const studyHubJs = fs.existsSync(path.join(studyHubPublicDir, 'js'));
console.log(studyHubCss ? '✅ Study Hub CSS exists' : '❌ Study Hub CSS missing!');
console.log(studyHubJs ? '✅ Study Hub JS exists' : '❌ Study Hub JS missing!');

// Check redirects
console.log('\nChecking redirects file...');
if (fs.existsSync(path.join(publicDir, '_redirects'))) {
  console.log('✅ _redirects file exists');
  const redirectsContent = fs.readFileSync(path.join(publicDir, '_redirects'), 'utf8');
  if (redirectsContent.includes('campus-pulse') && redirectsContent.includes('study-hub')) {
    console.log('✅ _redirects contains proper rules');
  } else {
    console.error('❌ _redirects missing proper rules!');
  }
} else {
  console.error('❌ _redirects file missing!');
}

// Check fallback page
console.log('\nChecking fallback page...');
if (fs.existsSync(path.join(publicDir, 'fallback.html'))) {
  console.log('✅ fallback.html exists');
} else {
  console.error('❌ fallback.html missing!');
}

console.log('\n=== NETLIFY CONFIG CHECK ===');
// Check netlify.toml
if (fs.existsSync(path.join(__dirname, 'netlify.toml'))) {
  console.log('✅ netlify.toml exists');
  const netlifyContent = fs.readFileSync(path.join(__dirname, 'netlify.toml'), 'utf8');
  if (netlifyContent.includes('campus-pulse') && netlifyContent.includes('study-hub')) {
    console.log('✅ netlify.toml contains proper redirects');
  } else {
    console.error('❌ netlify.toml missing proper redirects!');
  }
} else {
  console.error('❌ netlify.toml missing!');
}

// Check build script
if (fs.existsSync(path.join(__dirname, 'netlify-build.sh'))) {
  console.log('✅ netlify-build.sh exists');
} else {
  console.error('❌ netlify-build.sh missing!');
}

console.log('\n=== CHECK COMPLETE ===');
console.log('Run this script before deploying to ensure all required files are in place.');
