import fs from 'fs-extra';
import path from 'path';
import { fileURLToPath } from 'url';

// Get the directory name in ESM
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Source and destination paths
const sourceDir = path.join(__dirname, 'STUDY HUB', 'website');
const destDir = path.join(__dirname, 'public', 'study-hub');

// Ensure the destination directory exists
fs.ensureDirSync(destDir);

// Copy all files from the source to the destination
fs.copySync(sourceDir, destDir, { overwrite: true });

console.log('Study Hub website files copied to public directory successfully!');
