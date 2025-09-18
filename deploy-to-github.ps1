# GitHub Deployment Script for Sorting Visualizer
# Run this after creating your GitHub repository

Write-Host "🚀 Deploying Sorting Visualizer to GitHub Pages" -ForegroundColor Cyan
Write-Host "=============================================" -ForegroundColor Cyan

# Step 1: Replace YOUR_USERNAME with your actual GitHub username
$GITHUB_USERNAME = Read-Host "Enter your GitHub username"
$REPO_NAME = "sorting-visualizer"

Write-Host ""
Write-Host "📝 Step 1: Adding GitHub remote origin..." -ForegroundColor Yellow

# Add the remote origin (replace YOUR_USERNAME with actual username)
git remote add origin "https://github.com/$GITHUB_USERNAME/$REPO_NAME.git"

Write-Host "✅ Remote origin added" -ForegroundColor Green

Write-Host ""
Write-Host "📤 Step 2: Pushing code to GitHub..." -ForegroundColor Yellow

# Rename branch to main (GitHub default)
git branch -M main

# Push to GitHub
git push -u origin main

Write-Host "✅ Code pushed to GitHub successfully!" -ForegroundColor Green

Write-Host ""
Write-Host "🌐 Step 3: GitHub Pages Setup Instructions:" -ForegroundColor Cyan
Write-Host "1. Go to your repository: https://github.com/$GITHUB_USERNAME/$REPO_NAME" -ForegroundColor White
Write-Host "2. Click on 'Settings' tab" -ForegroundColor White
Write-Host "3. Scroll down to 'Pages' in the left sidebar" -ForegroundColor White
Write-Host "4. Under 'Source', select 'Deploy from a branch'" -ForegroundColor White
Write-Host "5. Select 'main' branch and '/ (root)' folder" -ForegroundColor White
Write-Host "6. Click 'Save'" -ForegroundColor White

Write-Host ""
Write-Host "🎉 Your website will be available at:" -ForegroundColor Green
Write-Host "https://$GITHUB_USERNAME.github.io/$REPO_NAME" -ForegroundColor Cyan

Write-Host ""
Write-Host "⏳ Note: It may take a few minutes for GitHub Pages to deploy your site." -ForegroundColor Yellow

Write-Host ""
Write-Host "📋 What's included in this deployment:" -ForegroundColor Magenta
Write-Host "✅ Interactive Sorting Visualizer" -ForegroundColor White
Write-Host "✅ 5 Sorting Algorithms (Bubble, Selection, Insertion, Merge, Quick)" -ForegroundColor White
Write-Host "✅ Mobile-friendly design with touch gestures" -ForegroundColor White
Write-Host "✅ Real-time statistics and animations" -ForegroundColor White
Write-Host "✅ Responsive design for all devices" -ForegroundColor White

Write-Host ""
Write-Host "🎯 Done! Your sorting visualizer is now ready for the world to see!" -ForegroundColor Green
