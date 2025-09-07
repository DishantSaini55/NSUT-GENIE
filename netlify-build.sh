#!/bin/bash

# Log each step for debugging in Netlify
echo "Starting build process..."
echo "Node version: $(node -v)"
echo "NPM version: $(npm -v)"

# Install dependencies
echo "Installing dependencies..."
npm ci

# Run copy scripts manually
echo "Running copy-study-hub script..."
node copy-study-hub.js

echo "Running copy-campus-pulse script..."
node copy-campus-pulse.js

# Build the main app with debug config
echo "Building the main application with debug info..."
npm run build:debug

# Copy fallback.html to dist/404.html to handle 404s
echo "Setting up 404 handling..."
cp public/fallback.html dist/404.html

# Create a special file in the dist folder to help with debugging
echo "Build completed at $(date)" > dist/build-info.txt
echo "Node version: $(node -v)" >> dist/build-info.txt
echo "NPM version: $(npm -v)" >> dist/build-info.txt
echo "Deployment environment: Netlify" >> dist/build-info.txt

# Ensure redirects are in place
echo "Ensuring redirects file is in place..."
cp public/_redirects dist/_redirects

echo "Build process complete!"
