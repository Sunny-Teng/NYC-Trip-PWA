#!/bin/bash

# NYC Trip PWA Deployment Script
# Choose one of the options below

echo "NYC Trip PWA Deployment Helper"
echo "=============================="
echo ""
echo "Choose your deployment option:"
echo "1) Use existing public repo (NYC-Trip-PWA)"
echo "2) Create new private repo (nyc-trip-pwa-private)"
echo ""
read -p "Enter choice (1 or 2): " choice

if [ "$choice" = "1" ]; then
    echo "Using existing repo: NYC-Trip-PWA"
    git remote add origin https://github.com/Sunny-Teng/NYC-Trip-PWA.git 2>/dev/null || git remote set-url origin https://github.com/Sunny-Teng/NYC-Trip-PWA.git
    git branch -M main
    git push -u origin main --force
    echo "✅ Pushed to existing repo"

elif [ "$choice" = "2" ]; then
    echo "Setting up new private repo..."
    echo "Please create the repo first at: https://github.com/new"
    echo "Repository name: nyc-trip-pwa-private"
    echo "Make sure it's set to PRIVATE"
    echo ""
    read -p "Press Enter after creating the repo..."

    git remote add origin https://github.com/Sunny-Teng/nyc-trip-pwa-private.git 2>/dev/null || git remote set-url origin https://github.com/Sunny-Teng/nyc-trip-pwa-private.git
    git branch -M main
    git push -u origin main
    echo "✅ Pushed to new private repo"
else
    echo "Invalid choice"
    exit 1
fi

echo ""
echo "Now deploying to Vercel..."
echo ""

# Check if Vercel CLI is installed
if ! command -v vercel &> /dev/null; then
    echo "Vercel CLI not found. Installing..."
    npm i -g vercel
fi

# Deploy to Vercel
echo "Starting Vercel deployment..."
vercel --prod

echo ""
echo "🎉 Deployment complete!"
echo "Your NYC Trip PWA should now be live on Vercel!"