import fs from 'fs-extra';
import path from 'path';
import { fileURLToPath } from 'url';
import { execSync } from 'child_process';

// Get the directory name in ESM
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Source and destination paths
const campusPulseDir = path.join(__dirname, 'CampusPulse');
const destDir = path.join(__dirname, 'public', 'campus-pulse');

try {
  // Check if we need to build
  console.log('Installing dependencies for Campus Pulse...');
  
  // Install dependencies first
  const installCommand = 'npm install';
  execSync(installCommand, {
    cwd: campusPulseDir,
    stdio: 'inherit'
  });
  
  console.log('Building Campus Pulse application...');
  
  // Build the Campus Pulse application with base path
  const buildCommand = 'npx vite build --base=/campus-pulse/';
  execSync(buildCommand, {
    cwd: campusPulseDir,
    stdio: 'inherit'
  });
  
  console.log('Campus Pulse build completed.');
  
  // Source directory for the built files
  const sourceDir = path.join(campusPulseDir, 'dist');
  
  // Ensure the destination directory exists
  fs.ensureDirSync(destDir);
  
  // Copy all files from the built directory to the destination
  fs.copySync(sourceDir, destDir, { overwrite: true });
  
  console.log('Campus Pulse website files copied to public directory successfully!');
} catch (error) {
  console.error('Error in Campus Pulse build or copy process:', error);
  // Continue anyway to not block the main app
}
